import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";

export default function Login(){
     const[error,setError] = useState('');
    const navigate = useNavigate();
    const [data,setData] = useState({
        email:'',
        password:''
    })
    const handleChange = (e) =>{
        setData(pre =>({...pre,[e.target.name]:e.target.value}))
    } 
    const handleSubmit = async(e) =>{
        e.preventDefault();
        setError('')
        try{
            const {data:res} = await API.post('api/auth',data);
            localStorage.setItem('token',res.token)   //setItem --> store the token, res->result
            navigate('/')
        } catch(err){
            const msg = err?.response?.data || err?.response?.message || 'Logging in Failed';
            setError(typeof msg === 'string' ? msg:'logging in failed')
        }
    }
   
    return(
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-12 col-sm-10 col-md-8 col-lg-6">
                    <div className="card shadow-sm">
                        <div className="card-body p-4">
                            <h3 className="mb-4 text-center">Login to your Account</h3>
                            <form onSubmit={handleSubmit}>
                                {error && <div className="alert alert-danger">{error}</div>}
                            <div className="row">
                                
                                <div className="mb-3">
                                    <label className="form-label">Email</label>
                                    <input type="email" name="email" className="form-control" placeholder="Vj@gmail.com"  onChange={handleChange} required ></input>
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Password</label>
                                    <input type="password" name="password" className="form-control" placeholder="Min 6 characters" onChange={handleChange} required></input>
                                </div>
                                    <button type="submit" className="btn btn-success w-100">Sign In</button>
                            </div>
                        </form>
                        <div className="text-center mt-3">
                            <span>Not Registered?</span>
                            <Link to="/signup">Sign Up</Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    )
}