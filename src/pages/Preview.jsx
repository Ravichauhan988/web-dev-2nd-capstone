import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getResumes } from "../utils/storage";
import ModernTemplate from "../components/ModernTemplate";
import MinimalTemplate from "../components/MinimalTemplate";
import { RiArrowLeftLine, RiPrinterLine, RiEditLine } from "react-icons/ri";

export default function Preview() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const resume = getResumes(user.id).find((r) => r.id === id);

  if (!resume) return (
    <div className="flex items-center justify-center h-64 text-slate-400">
      Resume not found.
    </div>
  );

  const handlePrint = () => window.print();

  return (
    <div>
      {/* Toolbar — hidden on print */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 print:hidden">
        <button onClick={() => navigate(`/builder/${id}`)}
          className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300 hover:text-indigo-600 transition-colors">
          <RiArrowLeftLine size={16} /> Back to Editor
        </button>
        <div className="flex gap-2">
          <button onClick={() => navigate(`/builder/${id}`)}
            className="flex items-center gap-2 px-4 py-2 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 rounded-lg text-sm hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
            <RiEditLine size={15} /> Edit
          </button>
          <button onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium transition-colors">
            <RiPrinterLine size={15} /> Print / Save PDF
          </button>
        </div>
      </div>

      {/* Template label — hidden on print */}
      <p className="text-xs text-slate-400 mb-3 print:hidden capitalize">
        Template: <span className="font-medium text-slate-600 dark:text-slate-300">{resume.template}</span>
      </p>

      {/* Resume output */}
      <div 
         id="print-area"
         className="bg-white shadow-lg rounded-xl overflow-hidden print:shadow-none print:rounded-none">
        {resume.template === "modern"
          ? <ModernTemplate resume={resume} />
          : <MinimalTemplate resume={resume} />
        }
      </div>

      
      
    </div>
  );
}
