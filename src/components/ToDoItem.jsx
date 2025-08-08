import React, {useState} from "react";

function ToDoItem(props) {
    const [isCompleted, setIsCompleted] = useState(false);

    function handleClick() {
        setIsCompleted(prevValue => !prevValue);
    }

    return (
        <li
            onClick={handleClick}
            style={{textDecoration: isCompleted ? "line-through" : "none"}}
        >
            {props.text}
        </li>
    );
}

export default ToDoItem;