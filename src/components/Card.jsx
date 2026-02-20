import React from 'react'

export const Card = ({ id, name, image }) => {
    return (
        <section style={{ minHeight: 300 }}>
            <h2 className="text-capitalize">
                #{id} - {name}
            </h2>

            <h3>Personajes de Rick and Morty</h3>

            <div>
                <img 
                    src={image} 
                    alt={name}
                    style={{ width: 200 }}
                />
            </div>
        </section>
    )
}