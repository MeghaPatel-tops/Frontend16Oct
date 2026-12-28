document.getElementById('todofrom').addEventListener('submit',(e)=>{
    e.preventDefault();
    let title=document.getElementById('title')
    let description=document.getElementById('description');
    let status = document.getElementById('status');

     let singleTodo={
        title:title.value,
        description :description.value,
        status:status.value
    }
    let oldTodo = JSON.parse(localStorage.getItem('todoArray'));
    if(oldTodo){
            oldTodo.push(singleTodo)
             localStorage.setItem('todoArray',JSON.stringify(oldTodo))
    }
    else{
        let todoArray = [];
    todoArray.push(singleTodo)

    localStorage.setItem('todoArray',JSON.stringify(todoArray))
    }


    title.value="";
    description.value=""
    status.value=""
    viewTodo()
})

function viewTodo(){
    const todoArray = JSON.parse(localStorage.getItem('todoArray'));
    if(todoArray){
        let str="";
        todoArray.forEach((index,i)=>{
            str+=`<tr>
                                <td>${i+1}</td>
                                <td>${index.title}</td>
                                <td>${index.description}</td>
                                <td>
                                    <span class="badge bg-warning text-dark">
                                        ${index.status}
                                    </span>
                                </td>
                                <td>
                                    <button class="btn btn-sm btn-success">
                                        Edit
                                    </button>
                                    <button class="btn btn-sm btn-danger">
                                        Delete
                                    </button>
                                </td>
                            </tr>`
        })
        document.getElementById('tododata').innerHTML=str
    }
}

window.onload=viewTodo()