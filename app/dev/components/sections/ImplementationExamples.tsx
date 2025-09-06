export default function ImplementationExamples() {
  return (
    <div className="mt-12 bg-brand-slate/10 rounded-xl p-6">
      <h3 className="text-xl font-orbitron mb-4 text-brand-periwinkle">Implementation Examples</h3>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-sm">
        <div>
          <h4 className="text-brand-sky-light mb-2">CSS Animation (Safest)</h4>
          <pre className="bg-black/30 p-3 rounded text-green-400 overflow-x-auto">
{`/* Add to globals.css */
.icon-spin {
  animation: spin 2s linear infinite;
}

.icon-pulse {
  animation: pulse 2s ease-in-out infinite;
}

/* Use in component */
<AboutIcon className="icon-spin" />`}
          </pre>
        </div>
        <div>
          <h4 className="text-brand-sky-light mb-2">SVG SMIL (Built-in)</h4>
          <pre className="bg-black/30 p-3 rounded text-blue-400 overflow-x-auto">
{`/* Inside SVG component */
<g>
  <animateTransform
    attributeName="transform"
    type="rotate"
    values="0 12 12;360 12 12"
    dur="2s"
    repeatCount="indefinite"
  />
  {/* Your icon paths */}
</g>`}
          </pre>
        </div>
      </div>
    </div>
  )
}