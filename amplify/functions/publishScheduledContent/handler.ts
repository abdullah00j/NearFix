import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import {
  DynamoDBDocumentClient,
  PutCommand,
  ScanCommand,
  UpdateCommand,
} from "@aws-sdk/lib-dynamodb";

const dynamodb = DynamoDBDocumentClient.from(new DynamoDBClient({}));
const draftsTable = process.env.ADMIN_CONTENT_TABLE!;
const publishedTable = process.env.PUBLISHED_CONTENT_TABLE!;
const auditTable = process.env.ADMIN_AUDIT_LOG_TABLE!;

export const handler = async () => {
  const now = new Date().toISOString();
  let lastKey: Record<string, unknown> | undefined;
  let published = 0;
  do {
    const result = await dynamodb.send(
      new ScanCommand({
        TableName: draftsTable,
        FilterExpression: "#status = :scheduled AND scheduledAt <= :now",
        ExpressionAttributeNames: { "#status": "status" },
        ExpressionAttributeValues: { ":scheduled": "SCHEDULED", ":now": now },
        ExclusiveStartKey: lastKey,
      }),
    );
    for (const item of result.Items ?? []) {
      if (typeof item.id !== "string" || typeof item.title !== "string")
        continue;
      const publishedAt = now;
      try {
        await dynamodb.send(
          new PutCommand({
            TableName: publishedTable,
            ConditionExpression: "attribute_not_exists(id)",
            Item: {
              id: item.id,
              sourceId: item.id,
              title: item.title,
              summary: item.summary ?? null,
              bodyHtml: item.bodyHtml ?? null,
              bannerImage: item.bannerImage ?? null,
              placement: item.placement,
              publishedAt,
              createdAt: now,
              updatedAt: now,
            },
          }),
        );
      } catch (error) {
        if (!(
          error instanceof Error &&
          error.name === "ConditionalCheckFailedException"
        ))
          throw error;
      }
      await dynamodb
        .send(
          new UpdateCommand({
            TableName: draftsTable,
            Key: { id: item.id },
            UpdateExpression: "SET #status = :published, updatedAt = :now",
            ConditionExpression: "#status = :scheduled AND scheduledAt <= :now",
            ExpressionAttributeNames: { "#status": "status" },
            ExpressionAttributeValues: {
              ":scheduled": "SCHEDULED",
              ":published": "PUBLISHED",
              ":now": now,
            },
          }),
        )
        .catch((error: unknown) => {
          if (
            error instanceof Error &&
            error.name === "ConditionalCheckFailedException"
          )
            return;
          throw error;
        });
      await dynamodb.send(
        new PutCommand({
          TableName: auditTable,
          Item: {
            id: crypto.randomUUID(),
            actorId: "SYSTEM",
            actorName: "Scheduled publisher",
            action: "CONTENT_PUBLISHED",
            entityType: "CONTENT",
            entityId: item.id,
            entityName: item.title,
            oldValues: JSON.stringify({ status: "SCHEDULED" }),
            newValues: JSON.stringify({ status: "PUBLISHED" }),
            metadata: JSON.stringify({ source: "scheduled-publisher" }),
            createdAt: now,
            updatedAt: now,
          },
        }),
      );
      published += 1;
    }
    lastKey = result.LastEvaluatedKey;
  } while (lastKey);
  return { published };
};
