import React, { useState } from 'react';

import Clock from './Clock';
import ProfessionSelector from './ProfessionSelector';
import JobMenu from './JobMenu';
import jobsData from './data';

function App() {
    const professions = Object.keys(jobsData);

    const [selectedJob, setSelectedJob] = useState(professions[0]);

    return (
        <div style={{ padding: '20px' }}>
            <h1>Лабораторная работа №2</h1>

            <hr />

            <h1>Задание 1</h1>

            <Clock format='24' timezone='+3:00' />
            <Clock format='12' timezone='-4:00' />
            <Clock />

            <hr />

            <h1>Задание 2</h1>

            <ProfessionSelector
                professions={professions}
                selectedJob={selectedJob}
                onSelect={setSelectedJob}
            />

            <JobMenu links={jobsData[selectedJob]} />
        </div>
    );
}

export default App;