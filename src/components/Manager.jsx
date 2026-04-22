import React from 'react'
import { useRef, useState, useEffect } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {
    const ref = useRef()
    const passwordRef = useRef()
    const [form, setform] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setPasswordArray] = useState([])

    const getPasswords=async()=>{
        let req=await fetch("http://localhost:3000/")
        let passwords=await req.json()
        setPasswordArray(passwords)
    }

    useEffect(() => {
        getPasswords()
    }, [])

    const copyText = (text) => {
        toast('Copied To Clipboard!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
        });
        navigator.clipboard.writeText(text);
    }


    const showPassword = () => {
        passwordRef.current.type = "text"
        if (ref.current.src.includes("icons/eyecross.png")) {
            ref.current.src = "icons/eye.png"
            passwordRef.current.type = "password"
        }
        else {
            passwordRef.current.type = "text"
            ref.current.src = "icons/eyecross.png"
        }
    }
    const savePassword =async () => {
        if (form.site.length > 3 && form.username.length > 3 && form.password.length > 3) {
            
            await fetch("http://localhost:3000/",{method:"DELETE",headers:{"content-Type":"application/json"},body:JSON.stringify({id:form.id})})
            //Save the password
            setPasswordArray([...passwordArray,{...form,id:uuidv4()}])
            await fetch("http://localhost:3000/",{method:"POST",headers:{"content-Type":"application/json"},body:JSON.stringify({...form,id:uuidv4()})})
            
            setform({ site: "", username: "", password: "" })

            toast('Password saved!', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
            });
        }
        else {
            toast('Error: Password not saved!');
        }
    }
    const deletePassword = async(id) => {
        let c = confirm("Do you really want to delete the Password?");
        if (c) {
            setPasswordArray(passwordArray.filter(item => item.id !== id))
            await fetch("http://localhost:3000/",{method:"DELETE",headers:{"content-Type":"application/json"},body:JSON.stringify({id})})
        }
        toast('Password deleted!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
        });
    }
    const editPassword = (id) => {
        setform({ ...passwordArray.filter(i => i.id === id)[0], id: id })
        setPasswordArray(passwordArray.filter(item => item.id !== id))
    }

    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }

    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={true}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="dark"
            />
            <div className="fixed inset-0 -z-10 min-h-screen w-full bg-white [background:radial-gradient(125%_125%_at_50%_10%,#fff_40%,#63e_100%)]"></div>
            <div className='p-3 md:mycontainer mx-auto min-h-[90vh] md:w-3/4'>
                <h1 className="font-bold text-2xl text-center m-5 ">
                    <div className='flex justify-center items-center'>
                    <span><img width={40} src="icons/logo.png" alt="" /></span>
                    <span className='text-green-600'>Lock</span>
                    <span className='text-black'>ify</span>
                    </div>
                    <p className='font-bold text-xl text-center'>Your Own Password Manager</p>
                </h1>
                <div className="item-center flex flex-col items-center gap-5 p-4">
                    <input value={form.site} onChange={handleChange} placeholder='Enter Website URL' className='border-black rounded-full border-2 w-full p-4 py-1' type="text" name='site' id='site' />
                    <div className='flex flex-col md:flex-row gap-5 w-full'>
                        <input value={form.username} onChange={handleChange} placeholder='Enter Username' className='border-black border-2 rounded-full w-full p-4 py-1' type="text" name='username' id='username' />
                        <div className='relative md:w-1/3'>
                            <input ref={passwordRef} value={form.password} onChange={handleChange} placeholder='Enter Password' className='border-black border-2 rounded-full w-full p-4 py-1 ' type="password" name='password' id='password' />
                            <span className='absolute right-[11px] cursor-pointer'><img ref={ref} onClick={showPassword} className='p-1' width={40} src="icons/eye.png" alt="eye" /></span>
                        </div>
                    </div>
                    <button onClick={savePassword} className='flex justify-center items-center gap-2 bg-purple-400 hover:bg-purple-300 rounded-full px-8 py-2 w-fit border border-purple-900'>
                        <lord-icon
                            src="https://cdn.lordicon.com/jgnvfzqg.json"
                            trigger="hover" >
                        </lord-icon>
                        Save</button>
                </div>
                <div className='table'>
                    <h1 className='font-bold text-xl p-2'>Your Passwords</h1>
                    {passwordArray.length === 0 && <div className='flex flex-col justify-center items-center'><span className='font-semibold'>No Passwords To Show</span><img width={400} src="/icons/nodata.svg" alt="no data" /></div>}
                    {passwordArray.length != 0 &&
                        <table className="table-fixed w-full rounded-md overflow-hidden">
                            <thead className=' bg-purple-800 text-white'>
                                <tr>
                                    <th className='py-2'>Site</th>
                                    <th className='py-2'>Username</th>
                                    <th className='py-2'>Password</th>
                                    <th className='py-2'>Action</th>
                                </tr>
                            </thead>
                            <tbody className='bg-purple-200'>
                                {passwordArray.map((item, index) => {
                                    return <tr key={index}>
                                        <td className='py-2 border border-white text-center '>
                                            <div className='flex items-center justify-center break-all'>
                                                <a href={item.site} target='_blank' rel="noreferrer"
                                                >{item.site}</a>
                                                <div className='lordiconcopy size-7 cursor-pointer' onClick={() => { copyText(item.site) }}>
                                                    <lord-icon
                                                        style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                                        src="https://cdn.lordicon.com/iykgtsbt.json"
                                                        trigger="hover" >
                                                    </lord-icon>
                                                </div>
                                            </div>
                                        </td>
                                        <td className='py-2 border border-white text-center'>
                                            <div className='flex items-center justify-center '>
                                                <span>{item.username}</span>
                                                <div className='lordiconcopy size-7 cursor-pointer' onClick={() => { copyText(item.username) }}>
                                                    <lord-icon
                                                        style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                                        src="https://cdn.lordicon.com/iykgtsbt.json"
                                                        trigger="hover" >
                                                    </lord-icon>
                                                </div>
                                            </div>
                                        </td>
                                        <td className='py-2 border border-white text-center'>
                                            <div className='flex items-center justify-center '>
                                                <span>{"*".repeat(item.password.length)}</span>
                                                <div className='lordiconcopy size-7 cursor-pointer' onClick={() => { copyText(item.password) }}>
                                                    <lord-icon
                                                        style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                                        src="https://cdn.lordicon.com/iykgtsbt.json"
                                                        trigger="hover" >
                                                    </lord-icon>
                                                </div>
                                            </div>
                                        </td>
                                        <td className='py-2 border border-white text-center'>
                                            <div className='flex items-center justify-center gap-1'>
                                                <span className='cursor-pointer mx-1' onClick={() => { editPassword(item.id) }}>
                                                    <lord-icon
                                                        style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                                        src="https://cdn.lordicon.com/gwlusjdu.json"
                                                        trigger="hover" >
                                                    </lord-icon>
                                                </span>
                                                <span className='cursor-pointer mx-1' onClick={() => { deletePassword(item.id) }}>
                                                    <lord-icon
                                                        style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                                        src="https://cdn.lordicon.com/skkahier.json"
                                                        trigger="hover" >
                                                    </lord-icon>
                                                </span>
                                            </div>
                                        </td>
                                    </tr>
                                })}

                            </tbody>
                        </table>}
                </div>
            </div>
        </>
    )
}

export default Manager;
