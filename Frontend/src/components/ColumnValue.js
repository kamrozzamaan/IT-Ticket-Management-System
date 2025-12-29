import React from 'react';

const ColumnValue = (props) => {
    return (
        <div className="col d-flex justify-content-left align-items-center">
            {props.value}
        </div>
    );
};

export default ColumnValue;