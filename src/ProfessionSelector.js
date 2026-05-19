import React from 'react';

function ProfessionSelector({ professions, selectedJob, onSelect }) {
    return (
        <div>
            <h2>Выберите профессию</h2>

            {professions.map((job) => (
                <label key={job} style={{ display: 'block' }}>
                    <input
                        type='radio'
                        value={job}
                        checked={selectedJob === job}
                        onChange={() => onSelect(job)}
                    />

                    {job}
                </label>
            ))}
        </div>
    );
}

export default ProfessionSelector;