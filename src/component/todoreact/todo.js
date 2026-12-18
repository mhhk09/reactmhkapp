import React, { useState , useEffect} from "react";
import "./style.css";

//get the local storage data
const getlocalData=()=>{
    const lists = localStorage.getItem("mytodolist");
    if(lists){
        return JSON.parse(lists);
    }
    else{
        return [];
    }
}
const Todo = () => {
    const [inputdata, setInputData] = useState("");
    const [items, setItems] = useState = useState(getLocalData());

    const addItem = () => {
        if (!inputdata) {
            alert("plz fill the data");
        }
        else {
            const myNewInputData={
                id:new Date().getTime().toString(),
                name:inputdata,
            };
            setItems([...items, myNewInputData]);
            setInputData("");
        }
    };
    //how to delete item section
    const deleteItem=(index)=>{
        const updatedItems=items.filter((curElem)=>{
            return curElem.id != index;
        });
        setItems(updatedItems);
    };
    //remove all elements
    const removeAll=()=>{
        setItems=([]);
    };
    //adding local storage
    useEffect(()=>{
        localStorage.setItem("mytodolist",JSON.stringify(items))
    },[items]);
    return (
        <>
            <div className="main-div">
                <div className="child-div">
                    <figure>
                        <img src="./images/todo.svg" alt="odologo" />
                        <figcaption>Add Your List Here✌️</figcaption>
                    </figure>
                    <div className="addItems">
                        <input type="text"
                            placeholder="add items📝"
                            className="form-control"
                            value={inputdata}
                            onChange={(event) => { setInputData(event.target.value) }} />
                        <i className="fa fa-plus add-btn" onClick={addItem}></i>
                    </div>
                    {/* show items */}
                    <div className="showItems">
                        {
                            items.map((curElem, index) => {
                                return (
                                    <div className="eachItem" key={curElem.id}>
                                        <h3>{curElem.name}</h3>
                                        <div className="todo-btn">
                                            <i className="far fa-edit add-btn"></i>
                                            <i className="far fa-trash-alt add-btn" onClick={()=>deleteItem(curElem.id)}></i>
                                        </div>
                                    </div>

                                )
                            })
                        }

                    </div>
                    {/* remove items */}
                    <div className="showItems">
                        <button className="btn effect04" data-sm-link-text="Remove All" onClick={removeAll}>
                            <span>Check List</span>
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Todo;