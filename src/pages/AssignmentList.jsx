// import React from 'react';
// import classNames from 'classnames';


// const MOCK = [
// { id: 1, title: 'Students - Filter & Sort', difficulty: 'Easy', desc: 'Select students older than 18 and sort by score.' },
// { id: 2, title: 'Sales - Aggregation', difficulty: 'Medium', desc: 'Compute monthly revenue grouped by product category.' },
// { id: 3, title: 'Employees - Joins', difficulty: 'Hard', desc: 'List employees with department and manager names.' }
// ];


// export default function AssignmentList({ onOpen }) {
// const [search, setSearch] = React.useState('');


// const filtered = MOCK.filter(a => (a.title + a.desc).toLowerCase().includes(search.toLowerCase()));


// return (
// <section className="assign-list">
// <div className="assign-list__controls">
// <input className="input" placeholder="Search assignments..." value={search} onChange={(e)=>setSearch(e.target.value)} />
// </div>


// <div className="cards">
// {filtered.map(a => (
// <article key={a.id} className={classNames('card', `card--${a.difficulty.toLowerCase()}`)}>
// <div className="card__left">
// <h3 className="card__title">{a.title}</h3>
// <p className="card__desc">{a.desc}</p>
// </div>
// <div className="card__right">
// <div className="badge">{a.difficulty}</div>
// <button className="btn btn--primary" onClick={() => onOpen(a.id)}>Attempt</button>
// </div>
// </article>
// ))}
// </div>
// </section>
// );
// }


import React from 'react';
import classNames from 'classnames';

const MOCK = [
    { id: 1, title: 'Students - Filter & Sort', difficulty: 'Easy', desc: 'Select students older than 18 and sort by score.' },
    { id: 2, title: 'Sales - Aggregation', difficulty: 'Medium', desc: 'Compute monthly revenue grouped by product category.' },
    { id: 3, title: 'Employees - Joins', difficulty: 'Hard', desc: 'List employees with department and manager names.' }
];

export default function AssignmentList({ onOpen }) {
    const [search, setSearch] = React.useState('');

    const filtered = MOCK.filter(a => (a.title + a.desc).toLowerCase().includes(search.toLowerCase()));

    return (
        <section className="assign-list">
            
            {/* ENHANCEMENT: Implements the search bar wrapper for the icon and better layout */}
            <div className="assign-list__controls">
                {/* When only the search bar is visible, the CSS handles centering/sizing.
                  If a Back link were needed here, it would go before the input-wrap--search.
                */}
                <div className="input-wrap--search">
                    <input 
                        className="input" 
                        placeholder="Search assignments..." 
                        value={search} 
                        onChange={(e)=>setSearch(e.target.value)} 
                    />
                </div>
            </div>
            
            <div className="cards">
                {filtered.map(a => (
                    <article key={a.id} className={classNames('card', `card--${a.difficulty.toLowerCase()}`)}>
                        <div className="card__left">
                            <h3 className="card__title">{a.title}</h3>
                            <p className="card__desc">{a.desc}</p>
                        </div>
                        <div className="card__right">
                            <div className="badge">{a.difficulty}</div>
                            {/* ENHANCEMENT: Use enhanced primary button style */}
                            <button 
                                className="btn btn--primary" 
                                onClick={() => onOpen(a.id)}
                            >
                                Attempt
                            </button>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}