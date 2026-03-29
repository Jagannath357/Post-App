import { useSelector } from "react-redux";
import { editUserDetails } from "../../services/api";
import ProfileBar from "../../utility_pages/ProfileBar";
import { useEffect, useState } from "react";

const EditProfile = () => {
    const userId = useSelector(state=>state.statusReducer.user);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [state, setState] = useState("");
    const [address, setAddress] = useState("");
    const [phone, setPhone] = useState("");
    const [profession, setProfession] = useState("");
    const [gender, setGender] = useState("");
    const [dob, setDob] = useState("");

    const [nameError, setNameError] = useState("");
    const [emailError, setEmailError] = useState("");
    const [stateError, setStateError] = useState("");
    const [addressError, setAddressError] = useState("");
    const [phoneError, setPhoneError] = useState("");
    const [professionError, setProfessionError] = useState("");
    const [genderError, setGenderError] = useState("");
    const [dobError, setDobError] = useState("");

    // const [name, setName] = useState("");
    // const [name, setName] = useState("");
    // const [name, setName] = useState("");
    // const [name, setName] = useState("");
    // const [name, setName] = useState("");
    // const [name, setName] = useState("");
    // const [name, setName] = useState("");
    // const [name, setName] = useState("");
    // const [name, setName] = useState("");
    const handelFormSubmit = async (e) => {
        // e.preventDefault();
        // const details = {
        //     userId: userId,
        //     fullname: name,
        //     email: email,
        //     dob: dob,
        //     phone: phone
        // }
        // const res = await editUserDetails(userId, details)
        // .then((r)=>r.data).catch((err)=>console.log(err));
        // console.log(res);
    }
    const getUserDetails = async () => {
      const res = await fetch(`http://localhost:5000/user/${userId}`)
      .then((r)=> r.json())
      .catch((err)=> console.log(err));
      console.log(res);
      const data = res[0];
      setEmail(data.email);
    }
    useEffect(() => {
      getUserDetails();
    }, []);
    
  return (
    <div className="dark:bg-slate-600 flex flex-col gap-3 p-5">
      {/* <ProfileBar /> */}
      <h1 className="text-5xl dark:text-white text-center">
        Edit your Profile ID
      </h1>
      <form className="self-stretch flex flex-col" onSubmit={handelFormSubmit}>
        <div className="w-[80%] self-center flex flex-col gap-3 shadow-2xl dark:bg-slate-800 p-3 rounded-lg">
          <h2 className="dark:text-white text-2xl">Basic Details:</h2>
          <div className="flex max-sm:flex-col gap-1 justify-between">
            {/* 1st */}
            <div className="flex flex-col gap-2 p-2">
              <div>
                <label htmlFor="fullname" className=" dark:text-white">
                  Full name:{" "}
                </label>
                <input type="text" name="fullname" id="fullname" value={name} onChange={(e)=>setName(e.target.value)} />
              </div>
              <div>
                <label htmlFor="fullname" className=" dark:text-white">
                  Email:{" "}
                </label>
                <input type="email" name="email" id="email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
              </div>
              <div>
                <label htmlFor="fullname" className=" dark:text-white">
                  DOB:{" "}
                </label>
                <input type="date" name="dob" id="dob" value={dob} onChange={(e)=> setDob(e.target.value)} />
              </div>
              <div>
                <label htmlFor="mobile" className=" dark:text-white">
                  Mobile No.:{" "}
                </label>
                <input type="phone" name="mobile" id="mobile" value={phone} onChange={(e)=>setPhone(e.target.value)} />
              </div>
            </div>
            {/* 2nd */}
            <div className="flex flex-col gap-2 p-2">
              <div>
                <label htmlFor="state" className=" dark:text-white">
                  State:{" "}
                </label>
                <input type="text" name="state" id="state"  value={state} onChange={(e)=>setState(e.target.value)} />
              </div>
              <div>
                <label htmlFor="address" className=" dark:text-white">
                  Address:{" "}
                </label>
                <input type="text" name="address" id="address" value={address} onChange={(e)=>setAddress(e.target.value)} />
              </div>
              <div>
                <label htmlFor="profession" className=" dark:text-white">
                  Profession:{" "}
                </label>
                <input type="text" name="profession" id="profession"  value={profession} onChange={(e)=>setProfession(e.target.value)} />
              </div>
              <div className="dark:text-white">
                <label className=" dark:text-white">
                  Gender:{" "}
                </label>&nbsp;
                Male: &nbsp;<input type="radio" name="gender" value="male" />&nbsp;&nbsp;
                Female: &nbsp;<input type="radio" name="gender" value="female" />
              </div>
            </div>
            {/* 3rd */}
            {/* <div className="flex flex-col gap-2 p-2">
              <div>
                <label htmlFor="fullname" className=" dark:text-white">
                  Full name:{" "}
                </label>
                <input type="text" name="fullname" id="fullname" />
              </div>
              <div>
                <label htmlFor="fullname" className=" dark:text-white">
                  Email:{" "}
                </label>
                <input type="email" name="email" id="email" />
              </div>
              <div>
                <label htmlFor="fullname" className=" dark:text-white">
                  DOB:{" "}
                </label>
                <input type="date" name="dob" id="dob" />
              </div>
              <div>
                <label htmlFor="mobile" className=" dark:text-white">
                  Mobile No.:{" "}
                </label>
                <input type="phone" name="mobile" id="mobile" />
              </div>
            </div> */}
          </div>
          <div className="self-stretch">
            <button
              type="submit"
              className="w-full dark:text-white dark:bg-green-700 rounded-xl px-2 py-1 mt-2"
            >
              Submit
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default EditProfile;
