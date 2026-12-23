// ******************************AAM Jindagi*******************************

// function customReact(reactElement,maincontainer){
//     const dom=document.createElement(reactElement.type)
//     dom.innerHTML=reactElement.children
//     dom.setAttribute('href',reactElement.props.href)
//     dom.setAttribute('target',reactElement.props.target)

//     maincontainer.appendChild(dom)
// }

//*******************************Mentos Jindagi ****************************
function customReact(reactElement,maincontainer){
    const dom=document.createElement(reactElement.type)
    dom.innerHTML=reactElement.children
    for(const prop in reactElement.props){
        dom.setAttribute(prop,reactElement.props[prop])
    }
    maincontainer.appendChild(dom)
}




const reactElement={
    type:'a',
    props:{
        href:"https://www.google.com",
        target:"_blank"
    },
    children:"Click me to visit Google"
}

const maincontainer=document.querySelector('#root')

customReact(reactElement,maincontainer)