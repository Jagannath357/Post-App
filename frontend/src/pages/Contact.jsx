import { useState } from "react";

const Contact = () => {
  const [form, setForm] = useState({});

  const handelSubmit = (e)=>{
    e.preventDefault();
    console.log(form);
  }
  const handelForm = (e) => {
    console.log(e.target.name, e.target.value);
    setForm({
      ...form,
      [e.target.name] : e.target.value
    })
  }
  return (
    <div className="w-full flex flex-col items-center justify-center gap-5 mb-12">
      <h1 className="text-4xl text-blue-500 font-semibold dark:text-green-400">Contact</h1>
      <form onSubmit={handelSubmit} className="self-stretch xsm:w-[400px] xsm:self-center">
        <div className="w-full h-fit flex flex-col gap-1 max-xsm:p-6 p-12 bg-blue-300 rounded-xl">
          <label htmlFor="name">Full Name : </label>
          <input
            type="text"
            name="name"
            id="name"
            onChange={handelForm}
            className="rounded-lg p-1"
          />

          <label htmlFor="email">E-mail : </label>
          <input
            type="email"
            name="email"
            id="email"
            onChange={handelForm}
            className="rounded-lg p-1"
          />

          <label htmlFor="mobile">Mobile :</label>
          <input
            type="tel"
            name="mobile"
            id="mobile"
            onChange={handelForm}
            className="rounded-lg p-1"
          />

          <label htmlFor="country">Country : </label>
          <input
            type="text"
            name="country"
            id="country"
            onChange={handelForm}
            className="rounded-lg p-1"
          />

          <label htmlFor="state">State : </label>
          <input
            type="text"
            name="state"
            id="state"
            onChange={handelForm}
            className="rounded-lg p-1"
          />
          <div className="text-center mt-3">
            <button
              type="submit"
              className="w-1/2 bg-blue-600 text-white rounded-xl py-1"
            >
              Submit
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Contact;
