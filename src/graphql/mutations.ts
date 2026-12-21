/* tslint:disable */
/* eslint-disable */
// this is an auto generated file. This will be overwritten

import * as APITypes from "./API";
type GeneratedMutation<InputType, OutputType> = string & {
  __generatedMutationInput: InputType;
  __generatedMutationOutput: OutputType;
};

export const createAdminAuditLog = /* GraphQL */ `mutation CreateAdminAuditLog(
  $condition: ModelAdminAuditLogConditionInput
  $input: CreateAdminAuditLogInput!
) {
  createAdminAuditLog(condition: $condition, input: $input) {
    action
    actorId
    actorName
    createdAt
    entityId
    entityName
    entityType
    id
    ipAddress
    metadata
    newValues
    oldValues
    updatedAt
    userAgent
    __typename
  }
}
` as GeneratedMutation<
  APITypes.CreateAdminAuditLogMutationVariables,
  APITypes.CreateAdminAuditLogMutation
>;
export const createAdminContent = /* GraphQL */ `mutation CreateAdminContent(
  $condition: ModelAdminContentConditionInput
  $input: CreateAdminContentInput!
) {
  createAdminContent(condition: $condition, input: $input) {
    bannerImage
    bodyHtml
    createdAt
    id
    placement
    scheduledAt
    status
    summary
    title
    updatedAt
    __typename
  }
}
` as GeneratedMutation<
  APITypes.CreateAdminContentMutationVariables,
  APITypes.CreateAdminContentMutation
>;
export const createBooking = /* GraphQL */ `mutation CreateBooking(
  $condition: ModelBookingConditionInput
  $input: CreateBookingInput!
) {
  createBooking(condition: $condition, input: $input) {
    agreedPrice
    arrivedAt
    canceledBy
    canceledReason
    changeStatus
    completedAt
    coordinates
    createdAt
    description
    id
    location
    photos
    proposalNote
    proposedLocation
    proposedPrice
    proposedScheduledAt
    provider {
      CNICBackSide
      CNICFrontSide
      CNICNAME
      CNICNumber
      availabilityStatus
      bio
      businessName
      createdAt
      experience
      id
      owner
      selfie
      serviceArea
      updatedAt
      userId
      verificationStatus
      __typename
    }
    providerId
    providerServiceId
    providerUserId
    scheduledAt
    startedAt
    status
    updatedAt
    user {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    userId
    __typename
  }
}
` as GeneratedMutation<
  APITypes.CreateBookingMutationVariables,
  APITypes.CreateBookingMutation
>;
export const createBookingMessage = /* GraphQL */ `mutation CreateBookingMessage(
  $condition: ModelBookingMessageConditionInput
  $input: CreateBookingMessageInput!
) {
  createBookingMessage(condition: $condition, input: $input) {
    bookingId
    createdAt
    id
    message
    recipientId
    senderId
    updatedAt
    __typename
  }
}
` as GeneratedMutation<
  APITypes.CreateBookingMessageMutationVariables,
  APITypes.CreateBookingMessageMutation
>;
export const createCategory = /* GraphQL */ `mutation CreateCategory(
  $condition: ModelCategoryConditionInput
  $input: CreateCategoryInput!
) {
  createCategory(condition: $condition, input: $input) {
    createdAt
    id
    isActive
    name
    updatedAt
    __typename
  }
}
` as GeneratedMutation<
  APITypes.CreateCategoryMutationVariables,
  APITypes.CreateCategoryMutation
>;
export const createCoupon = /* GraphQL */ `mutation CreateCoupon(
  $condition: ModelCouponConditionInput
  $input: CreateCouponInput!
) {
  createCoupon(condition: $condition, input: $input) {
    code
    createdAt
    endsAt
    id
    isActive
    maxRedemptions
    percentOff
    startsAt
    updatedAt
    __typename
  }
}
` as GeneratedMutation<
  APITypes.CreateCouponMutationVariables,
  APITypes.CreateCouponMutation
>;
export const createFavourite = /* GraphQL */ `mutation CreateFavourite(
  $condition: ModelFavouriteConditionInput
  $input: CreateFavouriteInput!
) {
  createFavourite(condition: $condition, input: $input) {
    createdAt
    id
    owner
    providerService
    updatedAt
    user {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    userId
    __typename
  }
}
` as GeneratedMutation<
  APITypes.CreateFavouriteMutationVariables,
  APITypes.CreateFavouriteMutation
>;
export const createMyProviderApplication = /* GraphQL */ `mutation CreateMyProviderApplication(
  $CNICBackSide: String
  $CNICFrontSide: String
  $CNICNAME: String
  $CNICNumber: String
  $businessName: String!
  $selfie: String
  $serviceArea: String!
) {
  createMyProviderApplication(
    CNICBackSide: $CNICBackSide
    CNICFrontSide: $CNICFrontSide
    CNICNAME: $CNICNAME
    CNICNumber: $CNICNumber
    businessName: $businessName
    selfie: $selfie
    serviceArea: $serviceArea
  ) {
    CNICBackSide
    CNICFrontSide
    CNICNAME
    CNICNumber
    applicationStatus
    businessName
    createdAt
    id
    owner
    selfie
    serviceArea
    updatedAt
    userId
    users {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    __typename
  }
}
` as GeneratedMutation<
  APITypes.CreateMyProviderApplicationMutationVariables,
  APITypes.CreateMyProviderApplicationMutation
>;
export const createNearFixProvider = /* GraphQL */ `mutation CreateNearFixProvider(
  $condition: ModelNearFixProviderConditionInput
  $input: CreateNearFixProviderInput!
) {
  createNearFixProvider(condition: $condition, input: $input) {
    CNICBackSide
    CNICFrontSide
    CNICNAME
    CNICNumber
    availabilityStatus
    bio
    bookings {
      nextToken
      __typename
    }
    businessName
    createdAt
    experience
    id
    owner
    reviews {
      nextToken
      __typename
    }
    selfie
    serviceArea
    services {
      nextToken
      __typename
    }
    updatedAt
    user {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    userId
    verificationStatus
    __typename
  }
}
` as GeneratedMutation<
  APITypes.CreateNearFixProviderMutationVariables,
  APITypes.CreateNearFixProviderMutation
>;
export const createNearFixUser = /* GraphQL */ `mutation CreateNearFixUser(
  $condition: ModelNearFixUserConditionInput
  $input: CreateNearFixUserInput!
) {
  createNearFixUser(condition: $condition, input: $input) {
    activeRole
    bookings {
      nextToken
      __typename
    }
    createdAt
    email
    favourites {
      nextToken
      __typename
    }
    id
    isPhoneVerified
    language
    location
    name
    notifications {
      nextToken
      __typename
    }
    owner
    phone
    profileImage
    provider {
      CNICBackSide
      CNICFrontSide
      CNICNAME
      CNICNumber
      availabilityStatus
      bio
      businessName
      createdAt
      experience
      id
      owner
      selfie
      serviceArea
      updatedAt
      userId
      verificationStatus
      __typename
    }
    providerApplication {
      CNICBackSide
      CNICFrontSide
      CNICNAME
      CNICNumber
      applicationStatus
      businessName
      createdAt
      id
      owner
      selfie
      serviceArea
      updatedAt
      userId
      __typename
    }
    pushToken
    reviews {
      nextToken
      __typename
    }
    status
    supportTickets {
      nextToken
      __typename
    }
    theme
    updatedAt
    warnings {
      nextToken
      __typename
    }
    __typename
  }
}
` as GeneratedMutation<
  APITypes.CreateNearFixUserMutationVariables,
  APITypes.CreateNearFixUserMutation
>;
export const createNotification = /* GraphQL */ `mutation CreateNotification(
  $condition: ModelNotificationConditionInput
  $input: CreateNotificationInput!
) {
  createNotification(condition: $condition, input: $input) {
    createdAt
    description
    id
    isRead
    providerId
    title
    updatedAt
    user {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    userId
    __typename
  }
}
` as GeneratedMutation<
  APITypes.CreateNotificationMutationVariables,
  APITypes.CreateNotificationMutation
>;
export const createProviderApplication = /* GraphQL */ `mutation CreateProviderApplication(
  $condition: ModelProviderApplicationConditionInput
  $input: CreateProviderApplicationInput!
) {
  createProviderApplication(condition: $condition, input: $input) {
    CNICBackSide
    CNICFrontSide
    CNICNAME
    CNICNumber
    applicationStatus
    businessName
    createdAt
    id
    owner
    selfie
    serviceArea
    updatedAt
    userId
    users {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    __typename
  }
}
` as GeneratedMutation<
  APITypes.CreateProviderApplicationMutationVariables,
  APITypes.CreateProviderApplicationMutation
>;
export const createProviderService = /* GraphQL */ `mutation CreateProviderService(
  $condition: ModelProviderServiceConditionInput
  $input: CreateProviderServiceInput!
) {
  createProviderService(condition: $condition, input: $input) {
    ProductImages
    category
    createdAt
    description
    id
    isActive
    owner
    price
    pricingType
    provider {
      CNICBackSide
      CNICFrontSide
      CNICNAME
      CNICNumber
      availabilityStatus
      bio
      businessName
      createdAt
      experience
      id
      owner
      selfie
      serviceArea
      updatedAt
      userId
      verificationStatus
      __typename
    }
    providerId
    updatedAt
    __typename
  }
}
` as GeneratedMutation<
  APITypes.CreateProviderServiceMutationVariables,
  APITypes.CreateProviderServiceMutation
>;
export const createPublishedContent = /* GraphQL */ `mutation CreatePublishedContent(
  $condition: ModelPublishedContentConditionInput
  $input: CreatePublishedContentInput!
) {
  createPublishedContent(condition: $condition, input: $input) {
    bannerImage
    bodyHtml
    createdAt
    id
    placement
    publishedAt
    sourceId
    summary
    title
    updatedAt
    __typename
  }
}
` as GeneratedMutation<
  APITypes.CreatePublishedContentMutationVariables,
  APITypes.CreatePublishedContentMutation
>;
export const createReviews = /* GraphQL */ `mutation CreateReviews(
  $condition: ModelReviewsConditionInput
  $input: CreateReviewsInput!
) {
  createReviews(condition: $condition, input: $input) {
    bookingId
    comment
    createdAt
    id
    provider {
      CNICBackSide
      CNICFrontSide
      CNICNAME
      CNICNumber
      availabilityStatus
      bio
      businessName
      createdAt
      experience
      id
      owner
      selfie
      serviceArea
      updatedAt
      userId
      verificationStatus
      __typename
    }
    rating
    revieweeId
    reviewerId
    type
    updatedAt
    userReview {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    __typename
  }
}
` as GeneratedMutation<
  APITypes.CreateReviewsMutationVariables,
  APITypes.CreateReviewsMutation
>;
export const createSupport = /* GraphQL */ `mutation CreateSupport(
  $condition: ModelSupportConditionInput
  $input: CreateSupportInput!
) {
  createSupport(condition: $condition, input: $input) {
    adminResponse
    againstUserId
    attachments
    complaint
    createdAt
    id
    owner
    resolvedAt
    resolvedBy
    status
    submitterRole
    updatedAt
    user {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    userId
    __typename
  }
}
` as GeneratedMutation<
  APITypes.CreateSupportMutationVariables,
  APITypes.CreateSupportMutation
>;
export const createWarning = /* GraphQL */ `mutation CreateWarning(
  $condition: ModelWarningConditionInput
  $input: CreateWarningInput!
) {
  createWarning(condition: $condition, input: $input) {
    createdAt
    id
    issuedBy
    issuedTo
    reason
    supportId
    updatedAt
    userWarnngs {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    __typename
  }
}
` as GeneratedMutation<
  APITypes.CreateWarningMutationVariables,
  APITypes.CreateWarningMutation
>;
export const deleteAdminAuditLog = /* GraphQL */ `mutation DeleteAdminAuditLog(
  $condition: ModelAdminAuditLogConditionInput
  $input: DeleteAdminAuditLogInput!
) {
  deleteAdminAuditLog(condition: $condition, input: $input) {
    action
    actorId
    actorName
    createdAt
    entityId
    entityName
    entityType
    id
    ipAddress
    metadata
    newValues
    oldValues
    updatedAt
    userAgent
    __typename
  }
}
` as GeneratedMutation<
  APITypes.DeleteAdminAuditLogMutationVariables,
  APITypes.DeleteAdminAuditLogMutation
>;
export const deleteAdminContent = /* GraphQL */ `mutation DeleteAdminContent(
  $condition: ModelAdminContentConditionInput
  $input: DeleteAdminContentInput!
) {
  deleteAdminContent(condition: $condition, input: $input) {
    bannerImage
    bodyHtml
    createdAt
    id
    placement
    scheduledAt
    status
    summary
    title
    updatedAt
    __typename
  }
}
` as GeneratedMutation<
  APITypes.DeleteAdminContentMutationVariables,
  APITypes.DeleteAdminContentMutation
>;
export const deleteBooking = /* GraphQL */ `mutation DeleteBooking(
  $condition: ModelBookingConditionInput
  $input: DeleteBookingInput!
) {
  deleteBooking(condition: $condition, input: $input) {
    agreedPrice
    arrivedAt
    canceledBy
    canceledReason
    changeStatus
    completedAt
    coordinates
    createdAt
    description
    id
    location
    photos
    proposalNote
    proposedLocation
    proposedPrice
    proposedScheduledAt
    provider {
      CNICBackSide
      CNICFrontSide
      CNICNAME
      CNICNumber
      availabilityStatus
      bio
      businessName
      createdAt
      experience
      id
      owner
      selfie
      serviceArea
      updatedAt
      userId
      verificationStatus
      __typename
    }
    providerId
    providerServiceId
    providerUserId
    scheduledAt
    startedAt
    status
    updatedAt
    user {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    userId
    __typename
  }
}
` as GeneratedMutation<
  APITypes.DeleteBookingMutationVariables,
  APITypes.DeleteBookingMutation
>;
export const deleteBookingMessage = /* GraphQL */ `mutation DeleteBookingMessage(
  $condition: ModelBookingMessageConditionInput
  $input: DeleteBookingMessageInput!
) {
  deleteBookingMessage(condition: $condition, input: $input) {
    bookingId
    createdAt
    id
    message
    recipientId
    senderId
    updatedAt
    __typename
  }
}
` as GeneratedMutation<
  APITypes.DeleteBookingMessageMutationVariables,
  APITypes.DeleteBookingMessageMutation
>;
export const deleteCategory = /* GraphQL */ `mutation DeleteCategory(
  $condition: ModelCategoryConditionInput
  $input: DeleteCategoryInput!
) {
  deleteCategory(condition: $condition, input: $input) {
    createdAt
    id
    isActive
    name
    updatedAt
    __typename
  }
}
` as GeneratedMutation<
  APITypes.DeleteCategoryMutationVariables,
  APITypes.DeleteCategoryMutation
>;
export const deleteCoupon = /* GraphQL */ `mutation DeleteCoupon(
  $condition: ModelCouponConditionInput
  $input: DeleteCouponInput!
) {
  deleteCoupon(condition: $condition, input: $input) {
    code
    createdAt
    endsAt
    id
    isActive
    maxRedemptions
    percentOff
    startsAt
    updatedAt
    __typename
  }
}
` as GeneratedMutation<
  APITypes.DeleteCouponMutationVariables,
  APITypes.DeleteCouponMutation
>;
export const deleteFavourite = /* GraphQL */ `mutation DeleteFavourite(
  $condition: ModelFavouriteConditionInput
  $input: DeleteFavouriteInput!
) {
  deleteFavourite(condition: $condition, input: $input) {
    createdAt
    id
    owner
    providerService
    updatedAt
    user {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    userId
    __typename
  }
}
` as GeneratedMutation<
  APITypes.DeleteFavouriteMutationVariables,
  APITypes.DeleteFavouriteMutation
>;
export const deleteNearFixProvider = /* GraphQL */ `mutation DeleteNearFixProvider(
  $condition: ModelNearFixProviderConditionInput
  $input: DeleteNearFixProviderInput!
) {
  deleteNearFixProvider(condition: $condition, input: $input) {
    CNICBackSide
    CNICFrontSide
    CNICNAME
    CNICNumber
    availabilityStatus
    bio
    bookings {
      nextToken
      __typename
    }
    businessName
    createdAt
    experience
    id
    owner
    reviews {
      nextToken
      __typename
    }
    selfie
    serviceArea
    services {
      nextToken
      __typename
    }
    updatedAt
    user {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    userId
    verificationStatus
    __typename
  }
}
` as GeneratedMutation<
  APITypes.DeleteNearFixProviderMutationVariables,
  APITypes.DeleteNearFixProviderMutation
>;
export const deleteNearFixUser = /* GraphQL */ `mutation DeleteNearFixUser(
  $condition: ModelNearFixUserConditionInput
  $input: DeleteNearFixUserInput!
) {
  deleteNearFixUser(condition: $condition, input: $input) {
    activeRole
    bookings {
      nextToken
      __typename
    }
    createdAt
    email
    favourites {
      nextToken
      __typename
    }
    id
    isPhoneVerified
    language
    location
    name
    notifications {
      nextToken
      __typename
    }
    owner
    phone
    profileImage
    provider {
      CNICBackSide
      CNICFrontSide
      CNICNAME
      CNICNumber
      availabilityStatus
      bio
      businessName
      createdAt
      experience
      id
      owner
      selfie
      serviceArea
      updatedAt
      userId
      verificationStatus
      __typename
    }
    providerApplication {
      CNICBackSide
      CNICFrontSide
      CNICNAME
      CNICNumber
      applicationStatus
      businessName
      createdAt
      id
      owner
      selfie
      serviceArea
      updatedAt
      userId
      __typename
    }
    pushToken
    reviews {
      nextToken
      __typename
    }
    status
    supportTickets {
      nextToken
      __typename
    }
    theme
    updatedAt
    warnings {
      nextToken
      __typename
    }
    __typename
  }
}
` as GeneratedMutation<
  APITypes.DeleteNearFixUserMutationVariables,
  APITypes.DeleteNearFixUserMutation
>;
export const deleteNotification = /* GraphQL */ `mutation DeleteNotification(
  $condition: ModelNotificationConditionInput
  $input: DeleteNotificationInput!
) {
  deleteNotification(condition: $condition, input: $input) {
    createdAt
    description
    id
    isRead
    providerId
    title
    updatedAt
    user {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    userId
    __typename
  }
}
` as GeneratedMutation<
  APITypes.DeleteNotificationMutationVariables,
  APITypes.DeleteNotificationMutation
>;
export const deleteProviderApplication = /* GraphQL */ `mutation DeleteProviderApplication(
  $condition: ModelProviderApplicationConditionInput
  $input: DeleteProviderApplicationInput!
) {
  deleteProviderApplication(condition: $condition, input: $input) {
    CNICBackSide
    CNICFrontSide
    CNICNAME
    CNICNumber
    applicationStatus
    businessName
    createdAt
    id
    owner
    selfie
    serviceArea
    updatedAt
    userId
    users {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    __typename
  }
}
` as GeneratedMutation<
  APITypes.DeleteProviderApplicationMutationVariables,
  APITypes.DeleteProviderApplicationMutation
>;
export const deleteProviderService = /* GraphQL */ `mutation DeleteProviderService(
  $condition: ModelProviderServiceConditionInput
  $input: DeleteProviderServiceInput!
) {
  deleteProviderService(condition: $condition, input: $input) {
    ProductImages
    category
    createdAt
    description
    id
    isActive
    owner
    price
    pricingType
    provider {
      CNICBackSide
      CNICFrontSide
      CNICNAME
      CNICNumber
      availabilityStatus
      bio
      businessName
      createdAt
      experience
      id
      owner
      selfie
      serviceArea
      updatedAt
      userId
      verificationStatus
      __typename
    }
    providerId
    updatedAt
    __typename
  }
}
` as GeneratedMutation<
  APITypes.DeleteProviderServiceMutationVariables,
  APITypes.DeleteProviderServiceMutation
>;
export const deletePublishedContent = /* GraphQL */ `mutation DeletePublishedContent(
  $condition: ModelPublishedContentConditionInput
  $input: DeletePublishedContentInput!
) {
  deletePublishedContent(condition: $condition, input: $input) {
    bannerImage
    bodyHtml
    createdAt
    id
    placement
    publishedAt
    sourceId
    summary
    title
    updatedAt
    __typename
  }
}
` as GeneratedMutation<
  APITypes.DeletePublishedContentMutationVariables,
  APITypes.DeletePublishedContentMutation
>;
export const deleteReviews = /* GraphQL */ `mutation DeleteReviews(
  $condition: ModelReviewsConditionInput
  $input: DeleteReviewsInput!
) {
  deleteReviews(condition: $condition, input: $input) {
    bookingId
    comment
    createdAt
    id
    provider {
      CNICBackSide
      CNICFrontSide
      CNICNAME
      CNICNumber
      availabilityStatus
      bio
      businessName
      createdAt
      experience
      id
      owner
      selfie
      serviceArea
      updatedAt
      userId
      verificationStatus
      __typename
    }
    rating
    revieweeId
    reviewerId
    type
    updatedAt
    userReview {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    __typename
  }
}
` as GeneratedMutation<
  APITypes.DeleteReviewsMutationVariables,
  APITypes.DeleteReviewsMutation
>;
export const deleteSupport = /* GraphQL */ `mutation DeleteSupport(
  $condition: ModelSupportConditionInput
  $input: DeleteSupportInput!
) {
  deleteSupport(condition: $condition, input: $input) {
    adminResponse
    againstUserId
    attachments
    complaint
    createdAt
    id
    owner
    resolvedAt
    resolvedBy
    status
    submitterRole
    updatedAt
    user {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    userId
    __typename
  }
}
` as GeneratedMutation<
  APITypes.DeleteSupportMutationVariables,
  APITypes.DeleteSupportMutation
>;
export const deleteWarning = /* GraphQL */ `mutation DeleteWarning(
  $condition: ModelWarningConditionInput
  $input: DeleteWarningInput!
) {
  deleteWarning(condition: $condition, input: $input) {
    createdAt
    id
    issuedBy
    issuedTo
    reason
    supportId
    updatedAt
    userWarnngs {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    __typename
  }
}
` as GeneratedMutation<
  APITypes.DeleteWarningMutationVariables,
  APITypes.DeleteWarningMutation
>;
export const ensureUser = /* GraphQL */ `mutation EnsureUser {
  ensureUser
}
` as GeneratedMutation<
  APITypes.EnsureUserMutationVariables,
  APITypes.EnsureUserMutation
>;
export const recordAdminAuditLog = /* GraphQL */ `mutation RecordAdminAuditLog(
  $action: String!
  $entityId: String!
  $entityName: String!
  $entityType: String!
  $metadata: String
  $newValues: String
  $oldValues: String
) {
  recordAdminAuditLog(
    action: $action
    entityId: $entityId
    entityName: $entityName
    entityType: $entityType
    metadata: $metadata
    newValues: $newValues
    oldValues: $oldValues
  ) {
    action
    actorId
    actorName
    createdAt
    entityId
    entityName
    entityType
    id
    ipAddress
    metadata
    newValues
    oldValues
    updatedAt
    userAgent
    __typename
  }
}
` as GeneratedMutation<
  APITypes.RecordAdminAuditLogMutationVariables,
  APITypes.RecordAdminAuditLogMutation
>;
export const reviewProviderApplication = /* GraphQL */ `mutation ReviewProviderApplication(
  $applicationId: ID!
  $applicationStatus: ApplicationStatus!
) {
  reviewProviderApplication(
    applicationId: $applicationId
    applicationStatus: $applicationStatus
  ) {
    CNICBackSide
    CNICFrontSide
    CNICNAME
    CNICNumber
    applicationStatus
    businessName
    createdAt
    id
    owner
    selfie
    serviceArea
    updatedAt
    userId
    users {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    __typename
  }
}
` as GeneratedMutation<
  APITypes.ReviewProviderApplicationMutationVariables,
  APITypes.ReviewProviderApplicationMutation
>;
export const updateAdminAuditLog = /* GraphQL */ `mutation UpdateAdminAuditLog(
  $condition: ModelAdminAuditLogConditionInput
  $input: UpdateAdminAuditLogInput!
) {
  updateAdminAuditLog(condition: $condition, input: $input) {
    action
    actorId
    actorName
    createdAt
    entityId
    entityName
    entityType
    id
    ipAddress
    metadata
    newValues
    oldValues
    updatedAt
    userAgent
    __typename
  }
}
` as GeneratedMutation<
  APITypes.UpdateAdminAuditLogMutationVariables,
  APITypes.UpdateAdminAuditLogMutation
>;
export const updateAdminContent = /* GraphQL */ `mutation UpdateAdminContent(
  $condition: ModelAdminContentConditionInput
  $input: UpdateAdminContentInput!
) {
  updateAdminContent(condition: $condition, input: $input) {
    bannerImage
    bodyHtml
    createdAt
    id
    placement
    scheduledAt
    status
    summary
    title
    updatedAt
    __typename
  }
}
` as GeneratedMutation<
  APITypes.UpdateAdminContentMutationVariables,
  APITypes.UpdateAdminContentMutation
>;
export const updateBooking = /* GraphQL */ `mutation UpdateBooking(
  $condition: ModelBookingConditionInput
  $input: UpdateBookingInput!
) {
  updateBooking(condition: $condition, input: $input) {
    agreedPrice
    arrivedAt
    canceledBy
    canceledReason
    changeStatus
    completedAt
    coordinates
    createdAt
    description
    id
    location
    photos
    proposalNote
    proposedLocation
    proposedPrice
    proposedScheduledAt
    provider {
      CNICBackSide
      CNICFrontSide
      CNICNAME
      CNICNumber
      availabilityStatus
      bio
      businessName
      createdAt
      experience
      id
      owner
      selfie
      serviceArea
      updatedAt
      userId
      verificationStatus
      __typename
    }
    providerId
    providerServiceId
    providerUserId
    scheduledAt
    startedAt
    status
    updatedAt
    user {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    userId
    __typename
  }
}
` as GeneratedMutation<
  APITypes.UpdateBookingMutationVariables,
  APITypes.UpdateBookingMutation
>;
export const updateBookingMessage = /* GraphQL */ `mutation UpdateBookingMessage(
  $condition: ModelBookingMessageConditionInput
  $input: UpdateBookingMessageInput!
) {
  updateBookingMessage(condition: $condition, input: $input) {
    bookingId
    createdAt
    id
    message
    recipientId
    senderId
    updatedAt
    __typename
  }
}
` as GeneratedMutation<
  APITypes.UpdateBookingMessageMutationVariables,
  APITypes.UpdateBookingMessageMutation
>;
export const updateCategory = /* GraphQL */ `mutation UpdateCategory(
  $condition: ModelCategoryConditionInput
  $input: UpdateCategoryInput!
) {
  updateCategory(condition: $condition, input: $input) {
    createdAt
    id
    isActive
    name
    updatedAt
    __typename
  }
}
` as GeneratedMutation<
  APITypes.UpdateCategoryMutationVariables,
  APITypes.UpdateCategoryMutation
>;
export const updateCoupon = /* GraphQL */ `mutation UpdateCoupon(
  $condition: ModelCouponConditionInput
  $input: UpdateCouponInput!
) {
  updateCoupon(condition: $condition, input: $input) {
    code
    createdAt
    endsAt
    id
    isActive
    maxRedemptions
    percentOff
    startsAt
    updatedAt
    __typename
  }
}
` as GeneratedMutation<
  APITypes.UpdateCouponMutationVariables,
  APITypes.UpdateCouponMutation
>;
export const updateFavourite = /* GraphQL */ `mutation UpdateFavourite(
  $condition: ModelFavouriteConditionInput
  $input: UpdateFavouriteInput!
) {
  updateFavourite(condition: $condition, input: $input) {
    createdAt
    id
    owner
    providerService
    updatedAt
    user {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    userId
    __typename
  }
}
` as GeneratedMutation<
  APITypes.UpdateFavouriteMutationVariables,
  APITypes.UpdateFavouriteMutation
>;
export const updateMyProviderProfile = /* GraphQL */ `mutation UpdateMyProviderProfile(
  $availabilityStatus: AvailabilityStatus
  $bio: String
  $businessName: String!
  $experience: String
  $serviceArea: String!
) {
  updateMyProviderProfile(
    availabilityStatus: $availabilityStatus
    bio: $bio
    businessName: $businessName
    experience: $experience
    serviceArea: $serviceArea
  ) {
    CNICBackSide
    CNICFrontSide
    CNICNAME
    CNICNumber
    availabilityStatus
    bio
    bookings {
      nextToken
      __typename
    }
    businessName
    createdAt
    experience
    id
    owner
    reviews {
      nextToken
      __typename
    }
    selfie
    serviceArea
    services {
      nextToken
      __typename
    }
    updatedAt
    user {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    userId
    verificationStatus
    __typename
  }
}
` as GeneratedMutation<
  APITypes.UpdateMyProviderProfileMutationVariables,
  APITypes.UpdateMyProviderProfileMutation
>;
export const updateNearFixProvider = /* GraphQL */ `mutation UpdateNearFixProvider(
  $condition: ModelNearFixProviderConditionInput
  $input: UpdateNearFixProviderInput!
) {
  updateNearFixProvider(condition: $condition, input: $input) {
    CNICBackSide
    CNICFrontSide
    CNICNAME
    CNICNumber
    availabilityStatus
    bio
    bookings {
      nextToken
      __typename
    }
    businessName
    createdAt
    experience
    id
    owner
    reviews {
      nextToken
      __typename
    }
    selfie
    serviceArea
    services {
      nextToken
      __typename
    }
    updatedAt
    user {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    userId
    verificationStatus
    __typename
  }
}
` as GeneratedMutation<
  APITypes.UpdateNearFixProviderMutationVariables,
  APITypes.UpdateNearFixProviderMutation
>;
export const updateNearFixUser = /* GraphQL */ `mutation UpdateNearFixUser(
  $condition: ModelNearFixUserConditionInput
  $input: UpdateNearFixUserInput!
) {
  updateNearFixUser(condition: $condition, input: $input) {
    activeRole
    bookings {
      nextToken
      __typename
    }
    createdAt
    email
    favourites {
      nextToken
      __typename
    }
    id
    isPhoneVerified
    language
    location
    name
    notifications {
      nextToken
      __typename
    }
    owner
    phone
    profileImage
    provider {
      CNICBackSide
      CNICFrontSide
      CNICNAME
      CNICNumber
      availabilityStatus
      bio
      businessName
      createdAt
      experience
      id
      owner
      selfie
      serviceArea
      updatedAt
      userId
      verificationStatus
      __typename
    }
    providerApplication {
      CNICBackSide
      CNICFrontSide
      CNICNAME
      CNICNumber
      applicationStatus
      businessName
      createdAt
      id
      owner
      selfie
      serviceArea
      updatedAt
      userId
      __typename
    }
    pushToken
    reviews {
      nextToken
      __typename
    }
    status
    supportTickets {
      nextToken
      __typename
    }
    theme
    updatedAt
    warnings {
      nextToken
      __typename
    }
    __typename
  }
}
` as GeneratedMutation<
  APITypes.UpdateNearFixUserMutationVariables,
  APITypes.UpdateNearFixUserMutation
>;
export const updateNotification = /* GraphQL */ `mutation UpdateNotification(
  $condition: ModelNotificationConditionInput
  $input: UpdateNotificationInput!
) {
  updateNotification(condition: $condition, input: $input) {
    createdAt
    description
    id
    isRead
    providerId
    title
    updatedAt
    user {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    userId
    __typename
  }
}
` as GeneratedMutation<
  APITypes.UpdateNotificationMutationVariables,
  APITypes.UpdateNotificationMutation
>;
export const updateProviderApplication = /* GraphQL */ `mutation UpdateProviderApplication(
  $condition: ModelProviderApplicationConditionInput
  $input: UpdateProviderApplicationInput!
) {
  updateProviderApplication(condition: $condition, input: $input) {
    CNICBackSide
    CNICFrontSide
    CNICNAME
    CNICNumber
    applicationStatus
    businessName
    createdAt
    id
    owner
    selfie
    serviceArea
    updatedAt
    userId
    users {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    __typename
  }
}
` as GeneratedMutation<
  APITypes.UpdateProviderApplicationMutationVariables,
  APITypes.UpdateProviderApplicationMutation
>;
export const updateProviderService = /* GraphQL */ `mutation UpdateProviderService(
  $condition: ModelProviderServiceConditionInput
  $input: UpdateProviderServiceInput!
) {
  updateProviderService(condition: $condition, input: $input) {
    ProductImages
    category
    createdAt
    description
    id
    isActive
    owner
    price
    pricingType
    provider {
      CNICBackSide
      CNICFrontSide
      CNICNAME
      CNICNumber
      availabilityStatus
      bio
      businessName
      createdAt
      experience
      id
      owner
      selfie
      serviceArea
      updatedAt
      userId
      verificationStatus
      __typename
    }
    providerId
    updatedAt
    __typename
  }
}
` as GeneratedMutation<
  APITypes.UpdateProviderServiceMutationVariables,
  APITypes.UpdateProviderServiceMutation
>;
export const updatePublishedContent = /* GraphQL */ `mutation UpdatePublishedContent(
  $condition: ModelPublishedContentConditionInput
  $input: UpdatePublishedContentInput!
) {
  updatePublishedContent(condition: $condition, input: $input) {
    bannerImage
    bodyHtml
    createdAt
    id
    placement
    publishedAt
    sourceId
    summary
    title
    updatedAt
    __typename
  }
}
` as GeneratedMutation<
  APITypes.UpdatePublishedContentMutationVariables,
  APITypes.UpdatePublishedContentMutation
>;
export const updateReviews = /* GraphQL */ `mutation UpdateReviews(
  $condition: ModelReviewsConditionInput
  $input: UpdateReviewsInput!
) {
  updateReviews(condition: $condition, input: $input) {
    bookingId
    comment
    createdAt
    id
    provider {
      CNICBackSide
      CNICFrontSide
      CNICNAME
      CNICNumber
      availabilityStatus
      bio
      businessName
      createdAt
      experience
      id
      owner
      selfie
      serviceArea
      updatedAt
      userId
      verificationStatus
      __typename
    }
    rating
    revieweeId
    reviewerId
    type
    updatedAt
    userReview {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    __typename
  }
}
` as GeneratedMutation<
  APITypes.UpdateReviewsMutationVariables,
  APITypes.UpdateReviewsMutation
>;
export const updateSupport = /* GraphQL */ `mutation UpdateSupport(
  $condition: ModelSupportConditionInput
  $input: UpdateSupportInput!
) {
  updateSupport(condition: $condition, input: $input) {
    adminResponse
    againstUserId
    attachments
    complaint
    createdAt
    id
    owner
    resolvedAt
    resolvedBy
    status
    submitterRole
    updatedAt
    user {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    userId
    __typename
  }
}
` as GeneratedMutation<
  APITypes.UpdateSupportMutationVariables,
  APITypes.UpdateSupportMutation
>;
export const updateWarning = /* GraphQL */ `mutation UpdateWarning(
  $condition: ModelWarningConditionInput
  $input: UpdateWarningInput!
) {
  updateWarning(condition: $condition, input: $input) {
    createdAt
    id
    issuedBy
    issuedTo
    reason
    supportId
    updatedAt
    userWarnngs {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    __typename
  }
}
` as GeneratedMutation<
  APITypes.UpdateWarningMutationVariables,
  APITypes.UpdateWarningMutation
>;
