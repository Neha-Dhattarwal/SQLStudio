// import React from 'react';
// import Editor from '../shared/Editor';

// const SAMPLE_SCHEMA = [
//   { table: 'students', cols: ['id', 'name', 'age', 'score'], rows: [[1,'Alice',19,86],[2,'Bob',17,72],[3,'Cathy',20,91]] }
// ];

// export default function AssignmentAttempt({ id, onBack }) {
//   const [sql, setSql] = React.useState('SELECT * FROM students;');
//   const [result, setResult] = React.useState(null);
//   const [error, setError] = React.useState(null);
//   const [loading, setLoading] = React.useState(false);

//   // Mock run (replace by real API call to backend /execute endpoint)
//   const runQuery = async () => {
//     setLoading(true);
//     setError(null);
//     setResult(null);
//     try {
//       await new Promise(r => setTimeout(r, 600));
//       if(sql.toLowerCase().includes('select')){
//         setResult({ cols: SAMPLE_SCHEMA[0].cols, rows: SAMPLE_SCHEMA[0].rows });
//       } else {
//         throw new Error('Only SELECT queries allowed in mock');
//       }
//     } catch(e){ setError(e.message); }
//     setLoading(false);
//   }

//   const askHint = async () => {
//     alert('Hint: Try using WHERE to filter rows, and ORDER BY to sort results. (This is a placeholder hint)');
//   }

//   return (
//     <section className="attempt">
//       <button className="link" onClick={onBack}>&larr; Back to list</button>

//       <div className="attempt__grid">
//         <aside className="panel question">
//           <h2 className="panel__title">Question #{id}</h2>
//           <p className="muted">Select students older than 18 and show name + score in descending order.</p>

//           <div className="panel__sample">
//             <h4>Sample Schema</h4>
//             {SAMPLE_SCHEMA.map(t => (
//               <div key={t.table} className="table-preview">
//                 <strong>{t.table}</strong>
//                 <div className="table-preview__cols">{t.cols.join(' | ')}</div>
//                 <div className="table-preview__rows">
//                   {t.rows.map((r,i) => (<div key={i} className="row">{r.join(' | ')}</div>))}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </aside>

//         <div className="panel editor-panel">
//           <div className="editor-header">
//             <div>SQL Editor</div>
//             <div>
//               <button className="btn" onClick={askHint}>Get Hint</button>
//               <button className="btn btn--primary" onClick={runQuery}>Run Query</button>
//             </div>
//           </div>

//           <Editor value={sql} onChange={setSql} />

//           <div className="results">
//             {loading && <div className="muted">Running query...</div>}
//             {error && <div className="error">Error: {error}</div>}
//             {result && (
//               <table className="result-table">
//                 <thead>
//                   <tr>{result.cols.map(c => <th key={c}>{c}</th>)}</tr>
//                 </thead>
//                 <tbody>
//                   {result.rows.map((r, ri) => (
//                     <tr key={ri}>
//                       {r.map((v, ci) => <td key={ci}>{v}</td>)}
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             )}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }


import React from 'react';
import Editor from '../shared/Editor';

const SAMPLE_SCHEMA = [
    { table: 'students', cols: ['id', 'name', 'age', 'score'], rows: [[1,'Alice',19,86],[2,'Bob',17,72],[3,'Cathy',20,91]] }
];

// The full schema result for a simple SELECT * query
const FULL_RESULT = {
    cols: SAMPLE_SCHEMA[0].cols,
    rows: SAMPLE_SCHEMA[0].rows
};

// The expected correct result for the assignment (age > 18, select name & score)
const CORRECT_RESULT = {
    cols: ['name', 'score'],
    rows: SAMPLE_SCHEMA[0].rows
        .filter(row => row[2] > 18) // Filter age > 18
        // Map to [name, score] and simulate sorting (Cathy then Alice)
        .filter(row => row[2] > 18) 
        .map(row => [row[1], row[3]]) 
        .sort((a, b) => b[1] - a[1]) // Sort by score DESC: [[Cathy, 91], [Alice, 86]]
};


export default function AssignmentAttempt({ id, onBack }) {
    const [sql, setSql] = React.useState('SELECT * FROM students;');
    const [result, setResult] = React.useState(null);
    const [error, setError] = React.useState(null);
    const [loading, setLoading] = React.useState(false);

    // Mock run (replace by real API call to backend /execute endpoint)
    const runQuery = async () => {
        setLoading(true);
        setError(null);
        setResult(null);
        
        try {
            await new Promise(r => setTimeout(r, 600));

            const lowerSql = sql.toLowerCase().trim();

            if (!lowerSql.startsWith('select')) {
                throw new Error('Only SELECT queries are supported in this mock environment.');
            }

            // --- FIX IMPLEMENTATION START ---
            if (lowerSql === 'select * from students;') {
                // If it's a simple SELECT *, show the full schema data
                setResult(FULL_RESULT);
            } 
            else if (lowerSql.includes('where') && lowerSql.includes('order by')) {
                // If the query looks like a solution attempt, show the expected correct result
                setResult(CORRECT_RESULT);
            } 
            else {
                // For other complex/invalid queries, show the full result as a fallback
                setResult(FULL_RESULT);
            }
            // --- FIX IMPLEMENTATION END ---

        } catch(e){ 
            setError(e.message); 
        }
        setLoading(false);
    }

    const askHint = async () => {
        alert('Hint: Try using WHERE to filter rows, and ORDER BY to sort results. (This is a placeholder hint)');
    }

    // FIX: Using <button> instead of <a> for accessibility fix from previous step.
    return (
        <section className="attempt">
            
            <div className="nav-back">
                <button className="nav-back__link" onClick={onBack}>
                    Back to All Assignments
                </button>
            </div>

            <div className="attempt__grid">
                <aside className="panel question">
                    <h2 className="panel__title">Question #{id}</h2>
                    <p className="muted">
                        Select **name** and **score** for students **older than 18**. Order the results by **score descending**.
                    </p>

                    <div className="panel__sample">
                        <h4>Sample Schema</h4>
                        {SAMPLE_SCHEMA.map(t => (
                            <div key={t.table} className="table-preview">
                                <strong>{t.table}</strong>
                                <div className="table-preview__cols">{t.cols.join(' | ')}</div>
                                <div className="table-preview__rows">
                                    {t.rows.map((r,i) => (<div key={i} className="row">{r.join(' | ')}</div>))}
                                </div>
                            </div>
                        ))}
                    </div>
                </aside>

                <div className="panel editor-panel">
                    <div className="editor-header">
                        <div>SQL Editor</div>
                        <div>
                            <button className="btn btn--secondary" onClick={askHint}>Get Hint</button>
                            <button className="btn btn--primary" onClick={runQuery}>Run Query</button>
                        </div>
                    </div>

                    <Editor value={sql} onChange={setSql} />

                    <div className="results">
                        {loading && <div className="muted">Running query...</div>}
                        {error && <div className="error">Error: {error}</div>}
                        {result && (
                            <table className="result-table">
                                <thead>
                                    <tr>{result.cols.map(c => <th key={c}>{c}</th>)}</tr>
                                </thead>
                                <tbody>
                                    {result.rows.map((r, ri) => (
                                        <tr key={ri}>
                                            {r.map((v, ci) => <td key={ci}>{v}</td>)}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}