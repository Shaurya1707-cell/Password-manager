import React from 'react'
import { useRef } from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';


const Manager = () => {
    const ref = useRef()
    const passwordRef = useRef()
    const [form, setform] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setPasswordArray] = useState([])
    
    
    const getPasswords=async () => {
        let req = await fetch("http://localhost:3000/")
        let passwords = await req.json()
      
        console.log(passwords)
            setPasswordArray(passwords)
    }
    

    useEffect(() => {
       getPasswords()
       

    }, [])


    const showPassword = () => {
        passwordRef.current.type = "text"

        if (ref.current.src.includes("icons/hidden.png")) {

            ref.current.src = "icons/eye.png"
            passwordRef.current.type = "password"
        }
        else {
            passwordRef.current.type = "text"
            ref.current.src = "icons/hidden.png"
        }
    }

    const savePassword = async () => {
        if(form.site.length>3 && form.username.length>3 && form.password.length>3)  {

             await fetch("http://localhost:3000/", {method:"DELETE",headers:{"Content-Type":"application/json"},body:JSON.stringify( { id: form.id})})

              await fetch("http://localhost:3000/", {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify( {...form, id: uuidv4()})})
            // localStorage.setItem("password", JSON.stringify([...passwordArray, { ...form, id: uuidv4() }]))
            // setPasswordArray([...passwordArray, { ...form, id: uuidv4() }])
            console.log([...passwordArray, form])
            setform({ site: "", username: "", password: "" })
        }
        else{
            toast('Too short password not saved!')
        } 
    }

    const deletePassword = async (id) => {
        console.log("deleting password with id", id)
        let c = confirm("DO you really want to delete this password?")
        if (c) {
            setPasswordArray(passwordArray.filter(item => item.id !== id))
            let res = await fetch("http://localhost:3000/", {method:"DELETE",headers:{"Content-Type":"application/json"},body:JSON.stringify( { id})})
            // localStorage.setItem("password", JSON.stringify(passwordArray.filter(item => item.id !== id)))
        }
    }

    const editPassword = (id) => {
        console.log("editing password with id", id)
        setform({...passwordArray.filter(i => i.id === id)[0], id: id })
        setPasswordArray(passwordArray.filter(item => item.id !== id))
    }

    const handelchange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }

    const copytext = (text) => {
        toast('🦄 coppied to clipboard', {
            position: "top-right",
            autoClose: false,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
            transition: "Bounce"
        });
        navigator.clipboard.writeText(text)
    }

    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={false}
                newestOnTop
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                theme="light"
                transition="Bounce"
            />
           

            <div className="md:container mx-auto max-w-4xl text-center pt-7">
                <div className='text-white flex  flex-col p-4 gap-3 items-center '>
                    <h1 className='text-4xl'>
                        <span className='text-green-700'>&lt;</span>
                        PMA
                        <span className='text-green-700'>P/&gt;</span></h1>
                    <p className='font-thin text-lg'>
                        Your very<span className='text-green-700'> OWN</span> Password manager
                    </p>

                    <input value={form.site} onChange={handelchange} className='bg-gray-800 rounded-full w-full px-1.5 border border-green-100' placeholder='Website URL' type="text" name='site' id='site' />
                    <div className="flex flex-col md:flex-row gap-4 py-1 items-center w-full ">

                        <input value={form.username} onChange={handelchange} className='bg-gray-800 rounded-full w-full px-1.5 border border-green-100' placeholder='Username' type="text" name='username' id='username' />

                        <div className="relative">

                            <span className='right-0 absolute cursor-pointer ' onClick={showPassword}>
                                <img ref={ref} className="p-0.5" width={27} src="icons/eye.png" alt="eye" />
                            </span>
                            <input ref={passwordRef} value={form.password} onChange={handelchange} className='bg-gray-800 rounded-full w-full px-1.5 border border-green-100' placeholder='Password' type="password" name='password' id='password' />


                        </div>

                    </div>
                    <button className="flex w-1/2 items-center justify-center hover:bg-green-500 bg-green-700 rounded-full" onClick={savePassword}>
                        <lord-icon
                            src="https://cdn.lordicon.com/efxgwrkc.json"
                            trigger="hover"
                        >
                        </lord-icon>
                        Save Password</button>
                </div>

                <div className="passwords">
                    <h2 className='text-white font-bold text-xl py-4'>Your Passwords:-</h2>
                    {passwordArray.length === 0 && <div className='text-white'>No password to show</div>}
                    {passwordArray.length !== 0 && <table className="table-auto w-screen md:w-[97%] ml-6 overflow-hidden rounded-md text-white">
                        <thead className='bg-green-800'>
                            <tr >
                                <th className='py-1'>Site</th>
                                <th className='py-1'>Username</th>
                                <th className='py-1'>Password</th>
                                <th className='py-1'>Actions</th>
                            </tr>
                        </thead>
                        <tbody className='text-white'>
                            {passwordArray.map((item, index) => {


                                return <tr key={index}>

                                    <td className='text-center py-2 border border-white '>
                                        <div className=' flex items-center justify-center'>
                                            <a href={item.site} target="_blank">{item.site}</a>
                                            <div className='cursor-pointer' onClick={() => { copytext(item.site) }}>
                                                <img className='p-1' src="icons/copy.png" alt="copy" />
                                            </div>
                                        </div>
                                    </td>
                                    <td className='text-center py-2 border border-white '>
                                        <div className=' flex items-center justify-center'>
                                            {item.username}
                                            <div className='cursor-pointer' onClick={() => { copytext(item.username) }}>
                                                <img className='p-1' src="icons/copy.png" alt="copy" />
                                            </div>
                                        </div>
                                    </td>
                                    <td className='text-center py-2 border border-white '>
                                        <div className=' flex items-center justify-center'>
                                            {item.password}
                                            <div className='cursor-pointer' onClick={() => { copytext(item.password) }}>
                                                <img className='p-1' src="icons/copy.png" alt="copy" />
                                            </div>
                                        </div>
                                    </td>
                                    <td className='text-center py-2 border border-white '>
                                        <span className='cursor-pointer mx-1 ' onClick={() => { editPassword(item.id) }}><lord-icon
                                            src="https://cdn.lordicon.com/exymduqj.json"
                                            trigger="hover"
                                            colors="primary:#e4e4e4,secondary:#8930e8"
                                            style={{ "width": "25px", "height": "25px" }}>
                                        </lord-icon></span>
                                        <span className='cursor-pointer' onClick={() => { deletePassword(item.id) }}><lord-icon
                                            src="https://cdn.lordicon.com/jzinekkv.json"
                                            trigger="hover"
                                            colors="primary:#e4e4e4,secondary:#8930e8"
                                            style={{ "width": "25px", "height": "25px" }}>
                                        </lord-icon></span>
                                    </td>
                                </tr>
                            })}
                        </tbody>
                    </table>
                    }
                </div>
            </div>
        </>
    )
}
export default Manager