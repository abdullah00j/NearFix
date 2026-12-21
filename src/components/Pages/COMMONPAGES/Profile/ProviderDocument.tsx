import { useProviderDocumentUrl } from "@/data/PROVIDER/ProviderQueries";
import { ExternalLink } from "lucide-react";
import Loader from "@/components/common/Loader";

const ProviderDocument = ({
  label,
  path,
}: {
  label: string;
  path: string | null | undefined;
}) => {
  const documentQuery = useProviderDocumentUrl(path);
  return (
    <div>
      <p className="mb-2 text-sm font-medium text-slate-800 dark:text-slate-200">
        {label}
      </p>
      {documentQuery.data ? (
        <a
          href={documentQuery.data}
          target="_blank"
          rel="noreferrer"
          className="group block overflow-hidden rounded-lg border border-slate-200 dark:border-[#303030]"
        >
          <img
            src={documentQuery.data}
            alt={label}
            className="h-48 w-full bg-slate-50 object-contain transition group-hover:opacity-90 dark:bg-[#1b1b1b]"
          />
          <span className="flex items-center justify-between border-t border-slate-200 px-3 py-2 text-sm dark:border-[#303030]">
            Open document <ExternalLink size={15} />
          </span>
        </a>
      ) : (
        path && documentQuery.isLoading ? <Loader label="Loading document..." /> : <p className="text-sm text-slate-500 dark:text-slate-400">—</p>
      )}
    </div>
  );
};


export default ProviderDocument;