// * Html Elements 
var nameInput = document.getElementById("nameInput")
var urlInput = document.getElementById("urlInput")
var tableBody = document.getElementById("tableBody")

// ! App Variables
var nameRegex = /^.{3,}$/;
var urlRegex = /^(https?:\/\/)?(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()!@:%_\+.~#?&\/\/=]*)$/;
var websiteList = []
if (localStorage.getItem("websiteList") !== null) {
    var websiteList = JSON.parse(localStorage.getItem("websiteList"));
}
displayAllSites();

// ^ Functions 
function addWebsite() {
    if (validate(nameRegex, nameInput) && validate(urlRegex, urlInput)) {
        var website = {
            name: nameInput.value,
            url: urlInput.value,
        }
        websiteList.push(website)
        localStorage.setItem("websiteList", JSON.stringify(websiteList))
        displaySite(websiteList.length - 1);
        clearInputs();
    }
    else {
        alert("Site name must contain at least 3 characters And Site URL must be a valid one")
    }
}
function displaySite(index) {
    var websiteHtml = `
     <tr>
             <td class="p-2">${index + 1}</td>
             <td class="p-2">${websiteList[index].name}</td>
             <td><button class="btn btn-visit text-white" onclick="visitUrl(${index})"> <i
             class="fa-solid fa-eye pe-2"></i>Visit</button>
             </td>
             <td><button class="btn btn-delete text-white"onclick="deleteSite(${index})"><i class="fa-solid fa-trash-can"></i>
              Delete</button></td>
     </tr>
    `
    tableBody.innerHTML += websiteHtml;
}

function displayAllSites() {
    for (var i = 0; i < websiteList.length; i++) {
        displaySite(i);
    }
}
function clearInputs() {
    nameInput.value = "";
    urlInput.value = "";
}
function deleteSite(index) {
    websiteList.splice(index, 1);
    localStorage.setItem("websiteList", JSON.stringify(websiteList));
    tableBody.innerHTML = "";
    displayAllSites();
}
function validate(regex, input) {
    if (regex.test(input.value)) {
        input.classList.add("is-valid")
        input.classList.remove("is-invalid")
        return true;
    }
    else {
        input.classList.add("is-invalid")
        input.classList.remove("is-valid")
        return false;
    }
}

function visitUrl(index) {
    if (!websiteList[index].url.startsWith('https://')) {
        websiteList[index].url = 'http://' + websiteList[index].url
        window.open(websiteList[index].url, '_blank');
    }
    else {
        window.open(websiteList[index].url, '_blank');
    }
}