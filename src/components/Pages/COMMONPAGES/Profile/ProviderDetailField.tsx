const ProviderDetailField = ({
  label,
  value,
}: {
  label: string;
  value: string | null | undefined;
}) => (
  <div>
    <dt className="text-sm font-medium text-slate-500 dark:text-slate-400">
      {label}
    </dt>
    <dd className="mt-1 whitespace-pre-wrap text-sm text-slate-900 dark:text-slate-100">
      {value?.trim() || "—"}
    </dd>
  </div>
);

export default ProviderDetailField;