// import React from 'react';
// import AssignmentList from './pages/AssignmentList';
// import AssignmentAttempt from './pages/AssignmentAttempt';
// import './styles/vars.scss';


// export default function App() {
// const [route, setRoute] = React.useState({ page: 'list', id: null });


// return (
// <div className="app">
// <header className="header">
// <div className="container header__inner">
// <h1 className="header__brand">SQLStudio</h1>
// <nav className="header__nav">
// <button className="btn" onClick={() => setRoute({ page: 'list', id: null })}>Assignments</button>
// </nav>
// </div>
// </header>


// <main className="container main">
// {route.page === 'list' && <AssignmentList onOpen={(id) => setRoute({ page: 'attempt', id })} />}
// {route.page === 'attempt' && <AssignmentAttempt id={route.id} onBack={() => setRoute({ page: 'list', id: null })} />}
// </main>


// <footer className="footer">
// <div className="container footer__inner">Made with ❤️ — SQLStudio</div>
// </footer>
// </div>
// );
// }


import React from 'react';
import AssignmentList from './pages/AssignmentList';
import AssignmentAttempt from './pages/AssignmentAttempt';
import './styles/vars.scss';

// Updated App component with a dedicated header/footer and routing logic
export default function App() {
    const [route, setRoute] = React.useState({ page: 'list', id: null });
    const isListView = route.page === 'list';

    return (
        <div className="app">
            {/* Header remains consistent across all pages */}
            <header className="header">
                <div className="container header__inner">
                    <h1 className="header__brand">SQLStudio</h1>
                    <nav className="header__nav">
                        {/* Use the enhanced btn--secondary style for navigation */}
                       
                    </nav>
                </div>
            </header>

            {/* Main content area */}
            <main className="container main">
                {/* The components (AssignmentList and AssignmentAttempt) will 
                  now be responsible for rendering their specific navigation 
                  enhancements (search bar or back link) using the provided classes.
                */}
                {isListView && (
                    <AssignmentList 
                        onOpen={(id) => setRoute({ page: 'attempt', id })} 
                    />
                )}
                
                {!isListView && (
                    <AssignmentAttempt 
                        id={route.id} 
                        onBack={() => setRoute({ page: 'list', id: null })} 
                    />
                )}
            </main>

            {/* Footer fixed to the bottom */}
            <footer className="footer">
                <div className="container footer__inner">
                    Made with ❤️ — SQLStudio
                </div>
            </footer>
        </div>
    );
}

// NOTE: You must update AssignmentList.jsx to include the search input wrapper:
/*
<div className="assign-list__controls">
    <div className="input-wrap--search">
        <input type="text" placeholder="Search assignments..." className="input" />
    </div>
</div>
*/

// NOTE: You must update AssignmentAttempt.jsx to include the back button:
/*
<div className="nav-back">
    <a href="#" className="nav-back__link" onClick={onBack}>Back to All Assignments</a>
</div>
*/