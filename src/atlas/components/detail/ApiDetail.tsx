import { ArrowLeft } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { workerRunner } from '../../runtime/workerRunner';
import type { JsApiItem, SandboxExecutionResult } from '../../types/atlas';
import { JsCodeBlock } from '../ui/JsCodeBlock';
import { JsLiveRunner } from '../ui/JsLiveRunner';

interface ApiDetailProps {
  readonly api: JsApiItem;
  readonly onSelectApi: (apiId: string) => void;
  readonly onBackHome: () => void;
}

export function ApiDetail({ api, onSelectApi, onBackHome }: ApiDetailProps) {
  const [code, setCode] = useState<string>(api.exampleCode);
  const [result, setResult] = useState<SandboxExecutionResult | null>(null);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const executeCode = useCallback(async (sourceCode: string) => {
    setIsRunning(true);
    const res = await workerRunner.run(sourceCode, 4000);
    setResult(res);
    setIsRunning(false);
  }, []);

  useEffect(() => {
    setCode(api.exampleCode);
    void executeCode(api.exampleCode);
  }, [api, executeCode]);

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-7 lg:px-8">
      {/* Header */}
      <div className="space-y-3 border-b border-slate-200 pb-6 dark:border-slate-800">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Quay về tổng quan</span>
        </button>

        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
          <span>subpath: {api.subpath}</span>
          <span aria-hidden="true">·</span>
          <span>kind: {api.kind}</span>
          <span aria-hidden="true">·</span>
          <span>public</span>
        </div>

        <h1 className="font-mono text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          {api.title}
        </h1>

        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {api.summary}
        </p>
        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          {api.definition}
        </p>
      </div>

      {/* Signature & Parameters */}
      <section className="space-y-4">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
          Chữ ký &amp; Tham số
        </h2>

        <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 font-mono text-xs text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100">
          {api.syntax.signature}
        </pre>

        {api.syntax.parameters.length > 0 && (
          <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
                  <th className="px-3.5 py-2.5 font-semibold">Tham số</th>
                  <th className="px-3.5 py-2.5 font-semibold">Kiểu</th>
                  <th className="px-3.5 py-2.5 font-semibold">Bắt buộc</th>
                  <th className="px-3.5 py-2.5 font-semibold">Mô tả</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/70 bg-white dark:divide-slate-800/70 dark:bg-slate-900">
                {api.syntax.parameters.map((param) => (
                  <tr key={param.name}>
                    <td className="px-3.5 py-2.5 font-mono font-medium text-slate-900 dark:text-slate-100">
                      {param.name}
                    </td>
                    <td className="px-3.5 py-2.5 font-mono text-blue-700 dark:text-blue-400">
                      {param.type}
                    </td>
                    <td className="px-3.5 py-2.5 text-slate-600 dark:text-slate-400">
                      {param.required ? 'Có' : 'Tùy chọn'}
                    </td>
                    <td className="px-3.5 py-2.5 text-slate-700 dark:text-slate-300">
                      {param.description}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Interactive MWE Sandbox */}
      <section className="space-y-4">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
          Sandbox Chạy thử Trực tiếp (Web Worker)
        </h2>

        <JsCodeBlock
          code={code}
          defaultCode={api.exampleCode}
          onChange={setCode}
          onRun={() => void executeCode(code)}
          isRunning={isRunning}
          caption={api.exampleCaption}
        />

        <JsLiveRunner result={result} isRunning={isRunning} />
      </section>

      {/* Related APIs */}
      {api.relatedApis.length > 0 && (
        <section className="space-y-3 border-t border-slate-200 pt-6 dark:border-slate-800">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            API Liên quan
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {api.relatedApis.map((rel) => (
              <button
                key={rel.name}
                type="button"
                disabled={!rel.targetId}
                onClick={() => rel.targetId && onSelectApi(rel.targetId)}
                className="flex flex-col rounded-lg border border-slate-200 bg-white px-4 py-3 text-left transition-colors hover:border-blue-600/60 disabled:cursor-default dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/60"
              >
                <span className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">
                  {rel.name}
                </span>
                <span className="mt-1 text-xs text-slate-600 dark:text-slate-400">{rel.note}</span>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
