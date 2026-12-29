import DataTable from '../components/DataTable';
import FileUpload from '../components/FileUpload';
import StatCard from '../components/StatCard';
import { useDataset } from '../context/DatasetContext';

export default function UploadPage() {
  const { preview } = useDataset();
  const missing = preview?.columns.reduce(
    (sum, column) => sum + column.missing_values,
    0,
  ) ?? 0;
  const totalCells = (preview?.rows ?? 0) * (preview?.columns_count ?? 0);
  const completeness = totalCells
    ? Math.round(((totalCells - missing) / totalCells) * 100)
    : 100;

  return (
    <div className="space-y-6">
      <FileUpload />

      {preview && (
        <>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <StatCard label="Rows" value={String(preview.rows)} accent />
            <StatCard
              label="Columns"
              value={String(preview.columns_count)}
            />
            <StatCard
              label="Total missing"
              value={String(
                missing,
              )}
            />
            <StatCard label="Data quality" value={`${completeness}%`} />
          </div>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2"><div><h3 className="font-semibold text-slate-800">Data quality snapshot</h3><p className="mt-1 text-sm text-slate-500">A quick read on how complete your uploaded dataset is.</p></div><span className={`rounded-full px-3 py-1 text-xs font-semibold ${completeness >= 95 ? 'bg-emerald-100 text-emerald-700' : completeness >= 80 ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}`}>{completeness >= 95 ? 'Ready to analyze' : 'Review missing values'}</span></div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100"><div className={`h-full rounded-full ${completeness >= 95 ? 'bg-emerald-500' : completeness >= 80 ? 'bg-amber-500' : 'bg-red-500'}`} style={{ width: `${completeness}%` }} /></div>
          </section>

          <section className="space-y-3">
            <h3 className="font-semibold text-slate-700">Columns</h3>
            <DataTable
              headers={['Name', 'Data type', 'Missing values']}
              rows={preview.columns.map((column) => [
                column.name,
                column.data_type,
                column.missing_values,
              ])}
            />
          </section>

          <section className="space-y-3">
            <h3 className="font-semibold text-slate-700">
              Preview (first rows)
            </h3>
            <DataTable
              headers={preview.columns.map((column) => column.name)}
              rows={preview.preview.map((row) =>
                preview.columns.map((column) => {
                  const value = row[column.name];
                  return value === null || value === undefined
                    ? ''
                    : String(value);
                }),
              )}
            />
          </section>
        </>
      )}
    </div>
  );
}
