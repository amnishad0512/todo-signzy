import { useState } from "react";

const Form = () => {
    const [data, setData] = useState([]);
    const handleChange = (e) => {
        e.preventDefault();
       const payload =  new FormData()
       console.log(payload)

    }
    return <form className="w-25 flex flex" onSubmit={handleChange}>
        <div class="mb-3">
            <label for="fullName" class="form-label">Full Name</label>
            <input type="text" class="form-control" id="fullName" aria-describedby="emailHelp" />
        </div>
        <div class="mb-3">
            <label for="mobile" class="form-label">Mobile</label>
            <input type="text" class="form-control" id="mobile" />
        </div>
        <div class="mb-3">
            <label for="email" class="form-label">Email</label>
            <input type="email" class="form-control" id="email" />
        </div>
        <div class="mb-3">
            <label for="aadhar" class="form-label">Aadhar</label>
            <input type="text" class="form-control" id="email" />
        </div>
        <div class="mb-3">
            <label for="pan" class="form-label">Pan</label>
            <input type="text" class="form-control" id="pan" />
        </div>
        <div class="mb-3">
            <label for="cardType" class="form-label">Pan</label>
            <select class="form-control" id="cardType">
                <option value="" selected disabled>Select Card Type</option>
                <option value="a">A</option>
                <option value="b">B</option>
            </select>
        </div>
        <div class="mb-3">
            <label for="empType" class="form-label">Pan</label>
            <select class="form-control" id="empType">
                <option value="" selected disabled>Employee Type</option>
                <option value="a">A</option>
                <option value="b">B</option>
            </select>
        </div>
        <div class="mb-3">
            <label for="salary" class="form-label">Monthly Salary</label>
            <input type="text" class="form-control" id="salary" />
        </div>
        <div class="mb-3 form-check">
            <input type="checkbox" class="form-check-input" id="exampleCheck1" />
            <label class="form-check-label" for="exampleCheck1">Check me out</label>
        </div>
        <button type="submit" class="btn btn-primary">Submit</button>
    </form>
}

export default Form;