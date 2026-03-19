const input = document.getElementById("inputItem");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");

addBtn.addEventListener("click", () => {
    if(input.value === "") {
        alert("Input Field cannot be Empty");
        return
    }

    const li = document.createElement("li");
    const delBtn = document.createElement("button");

    delBtn.textContent = "Delete";

    delBtn.classList.add("delete");

    li.textContent = input.value

    delBtn.addEventListener("click", () => {
        li.remove();
    })

    //============================== Double click Edit =======================================
    li.addEventListener("dblclick", () => {
        const oldText = li.firstChild.textContent;

        const inputField = document.createElement("input");
        inputField.type = "text";
        inputField.value = oldText;

        li.firstChild.replaceWith(inputField);              // text become editable here
        inputField.focus();                                 // cursor goes inside input so user can type immediately

        inputField.addEventListener("blur", () => {
            const newText = inputField.value.trim() || oldText;
            inputField.replaceWith(document.createTextNode(newText));
        });

        inputField.addEventListener("keypress", (e) => {
            if(e.key === "Enter") {
                inputField.blur();
            }
        })
    })


    li.appendChild(delBtn);
    list.appendChild(li)

    input.value = "";

})

input.addEventListener("keydown", (e) => {
    if(e.key === "Enter") {
        addBtn.click();
    }
})
