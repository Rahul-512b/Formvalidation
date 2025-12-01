let formData=document.querySelector('.form');
    let btn=document.querySelector('.button')
    let errormessages = document.querySelectorAll('.error-message')
    let emptyfields = document.querySelectorAll('.empty-field')
    let showpassword = document.querySelector('.btn');
    let firstName,lastName,email,password;
    let fstTarget,lstTarget,emailTarget,passTarget;
    let field;
    let fnFlag,lnFlag,eFlag,passFlag;
    
    let nameRegex = /^[a-z]+$/i;
    let emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
    let passwordRegex = /^(?=.*\d)(?=.*[!@#$%^&*])(?=.*[a-z])(?=.*[A-Z]).{8,}$/;

    for(errormessage of errormessages)
    {
        errormessage.classList.add('d-none')
    }

    for(emptyfield of emptyfields )
    {
        emptyfield.classList.add('d-none')
    }

    formData.addEventListener('keyup',(event)=>
    {
        event.preventDefault()
        field=event.target.dataset.key;
        switch(field)
        {
            case 'firstName':
            firstName=event.target.value
            fstTarget=event.target
            break;
            case 'lastName':
            lastName=event.target.value
            lstTarget=event.target
            break;
            case 'email':
            email=event.target.value
            emailTarget=event.target
            break;
            case 'password':
            password=event.target.value
            passTarget=event.target

            break;
            default:
            firstName,lastName,email,password="";
            break;
        }
    })

    btn.addEventListener("click",(event)=>
    {
        event.preventDefault()
        console.log(firstName,lastName,email,password)
        if (firstName)
        {
            emptyfields[0].classList.add('d-none')
            if(!nameRegex.test(firstName))
            {
                fnFlag=false;
                fstTarget.classList.add('error')
                errormessages[0].classList.remove('d-none')
            }
            else{
                errormessages[0].classList.add('d-none')
                fnFlag=true;
            }
        }
        else{
            emptyfields[0].classList.remove('d-none')
            
            
        }
        if (lastName)
        {
            emptyfields[1].classList.add('d-none')
            if(!nameRegex.test(lastName))
            {
                lnFlag=false
                lstTarget.classList.add('error')
                errormessages[1].classList.remove('d-none')
            }
            else{
                lnFlag=true;
                errormessages[1].classList.add('d-none')
                
            }
        }
        else{
            
            emptyfields[1].classList.remove('d-none')
        }
        if(email)
        {
            
            emptyfields[2].classList.add('d-none')
            if(!emailRegex.test(email))
            {
                
                emailTarget.classList.add('error')
                errormessages[2].classList.remove('d-none')
                eFlag=false;
            }
            else{
                eFlag=true;
                errormessages[2].classList.add('d-none')
                }
            
        }
        else{
            emptyfields[2].classList.remove('d-none')
        }
        if(password)
        {
            
            emptyfields[3].classList.add('d-none')
            if(!passwordRegex.test(password))
            {
                passFlag=false;
                passTarget.classList.add('error')
                errormessages[3].classList.remove('d-none')
                
            }
            else{
                passFlag=true;
                errormessages[3].classList.add('d-none')
                
            }
        }
        else{
            emptyfields[3].classList.remove('d-none')
        }

            console.log(fnFlag,lnFlag,eFlag,passFlag)
            if(fnFlag && lnFlag && eFlag && passFlag)
                {
                console.log("login")
                window.location.href="/success.html"
                }
    })
    showpassword.addEventListener('click',(event)=>
    {
        event.preventDefault()
        
        if(passTarget.getAttribute("type") === "text")
        {
            passTarget.setAttribute('type','password')
        }
        else{
            passTarget.setAttribute('type','text')
        }
    
            
    })