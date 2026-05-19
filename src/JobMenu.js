import React from 'react';

function JobMenu({ links }) {
    return (
        <div>
            <h2>Полезные ссылки</h2>

            <ul>
                {links.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>
        </div>
    );
}

export default JobMenu;