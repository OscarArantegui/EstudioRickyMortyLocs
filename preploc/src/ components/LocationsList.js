import React from 'react'
import LocationDetails from './LocationDetail'
const locationList = ({locations}) => {
    return ( 
        <div>
            {
                locations.map((location) => (
                    <LocationDetails
                    key={location.id}
                    location={location}
                    onClick={() => (location)}
                    />  
                ))
            }
        </div>
    );
}

export default locationList;