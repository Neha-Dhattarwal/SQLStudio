import React from 'react';
import MonacoEditor from '@monaco-editor/react';


export default function Editor({ value, onChange }){
return (
<div className="editor-wrap">
<MonacoEditor
    height="260px"     // increase height
    defaultLanguage="sql"
    value={value}
    onChange={v => onChange(v)}
    options={{
      minimap: { enabled: false },
      fontSize: 14,
      wordWrap: "on",
      scrollBeyondLastLine: false
    }}
/>

</div>
);
}