import { useEffect, useState } from "react"

const Dashboard = () => {
    const [details, setDetails] = useState([]);
    const fetchData = async () => {
        let data = await fetch("http://localhost:3000")
        data = await data.json()
        setDetails(data);
    }
    useEffect(() => {
        fetchData()
    },[])
    return (
        <>
            <h3>Dashboard</h3>
            <table class="table">
                <thead>
                    <tr>
                        <th scope="col">#</th>
                        <th scope="col">Name</th>
                        <th scope="col">Mobile</th>
                        <th scope="col">Email</th>
                        <th scope="col">Pan</th>
                        <th scope="col">Aadhaar</th>
                        <th scope="col">Employment Type</th>
                        <th scope="col">monthlySalary</th>
                    </tr>
                </thead>
                <tbody>
                    {details.map((data,index) => {
                        const {name, mobile, email, pan, aadhaar, employmentType, monthlyIncome} = data
                        return <tr>
                        <th scope="row">{index+1}</th>
                        <td>{name}</td>
                        <td>{mobile}</td>
                        <td>{email}</td>
                        <td>{pan}</td>
                        <td>{aadhaar}</td>
                        <td>{employmentType}</td>
                        <td>{monthlyIncome}</td>
                    </tr>
                  }) }

            </tbody>
        </table >
        </>
    )
}

export default Dashboard