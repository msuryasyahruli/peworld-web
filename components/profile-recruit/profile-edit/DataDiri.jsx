"use client";

import axios from "axios";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";

const DataDiri = () => {
  //update profile
  const [data, setData] = useState({
    company_name:"",
    recruiter_province: "",
    recruiter_city: "",
    recruiter_email:"",
    company_email: "",
    company_field: "",
    company_phone: "",
    company_info: "",
  });

  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
    // console.log(data);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const login = localStorage.getItem("user_id");
    axios
      .put(`${process.env.NEXT_PUBLIC_API}/recruiter/${login}`, data)
      .then((res) => {
        setData(res.data.data[0]);
        alert("Data updated");
        window.location.reload();
      })
      .catch((err) => {
        console.log(err);
        alert(err);
      });
  };

  const params = useParams();
  useEffect(() => {
    if (params.id) {
      axios
        .get(`${process.env.NEXT_PUBLIC_API}/recruiter/${params.id}`)
        .then((res) => {
          setData(res.data.data[0]);
        })
        .catch((err) => {
          console.log(err);
        });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.id]);

  return (
    <div>
      <div style={{ borderRadius: 8, background: "white", padding: 20 }}>
        <p style={{ fontWeight: 600, fontSize: 22 }}>Company details</p>
        <hr />
        <form onSubmit={handleSubmit}>
          <div>
            <p
              style={{
                color: "#9ea0a5",
                fontSize: 12,
                margin: "30px 0 0 0",
              }}
            >
              Company name
            </p>
            <input
              type="text"
              placeholder="Enter your company name"
              style={{
                width: "100%",
                height: 50,
                borderRadius: 4,
                border: "1px solid #e2e5ed",
              }}
              value={data.company_name}
              onChange={handleChange}
              name="company_name"
            />
          </div>
          <div>
            <p
              style={{
                color: "#9ea0a5",
                fontSize: 12,
                margin: "30px 0 0 0",
              }}
            >
              Industry
            </p>
            <input
              type="text"
              placeholder="Enter your company’s industry, e.g. finance"
              style={{
                width: "100%",
                height: 50,
                borderRadius: 4,
                border: "1px solid #e2e5ed",
              }}
              value={data.company_field}
              onChange={handleChange}
              name="company_field"
            />
          </div>
          <div>
            <p
              style={{
                color: "#9ea0a5",
                fontSize: 12,
                margin: "30px 0 0 0",
              }}
            >
              State or province
            </p>
            <input
              type="text"
              placeholder="Enter your state or province"
              style={{
                width: "100%",
                height: 50,
                borderRadius: 4,
                border: "1px solid #e2e5ed",
              }}
              value={data.recruiter_province}
              onChange={handleChange}
              name="recruiter_province"
            />
          </div>
          <div>
            <p
              style={{
                color: "#9ea0a5",
                fontSize: 12,
                margin: "30px 0 0 0",
              }}
            >
              City
            </p>
            <input
              type="text"
              placeholder="Enter your city"
              style={{
                width: "100%",
                height: 50,
                borderRadius: 4,
                border: "1px solid #e2e5ed",
              }}
              value={data.recruiter_city}
              onChange={handleChange}
              name="recruiter_city"
            />
          </div>
          <div>
            <p
              style={{
                color: "#9ea0a5",
                fontSize: 12,
                margin: "30px 0 0 0",
              }}
            >
              Short description
            </p>
            <textarea
              type="text"
              placeholder="Write a short description"
              style={{
                width: "100%",
                height: 100,
                borderRadius: 4,
                border: "1px solid #e2e5ed",
              }}
              name="company_info"
              value={data.company_info}
              onChange={handleChange}
            />
          </div>
          <div>
            <p
              style={{
                color: "#9ea0a5",
                fontSize: 12,
                margin: "30px 0 0 0",
              }}
            >
              Recruiter email
            </p>
            <input
              type="email"
              placeholder="Enter your email"
              style={{
                width: "100%",
                height: 50,
                borderRadius: 4,
                border: "1px solid #e2e5ed",
              }}
              value={data.recruiter_email}
              onChange={handleChange}
              name="recruiter_email"
            />
          </div>
          <div>
            <p
              style={{
                color: "#9ea0a5",
                fontSize: 12,
                margin: "30px 0 0 0",
              }}
            >
              Company email
            </p>
            <input
              type="email"
              placeholder="Enter your company email"
              style={{
                width: "100%",
                height: 50,
                borderRadius: 4,
                border: "1px solid #e2e5ed",
              }}
              value={data.company_email}
              onChange={handleChange}
              name="company_email"
            />
          </div><div>
            <p
              style={{
                color: "#9ea0a5",
                fontSize: 12,
                margin: "30px 0 0 0",
              }}
            >
              Phone number
            </p>
            <input
              type="text"
              placeholder="Enter your phone number"
              style={{
                width: "100%",
                height: 50,
                borderRadius: 4,
                border: "1px solid #e2e5ed",
              }}
              value={data.company_phone}
              onChange={handleChange}
              name="company_phone"
            />
          </div><div>
            <p
              style={{
                color: "#9ea0a5",
                fontSize: 12,
                margin: "30px 0 0 0",
              }}
            >
              LinkedIn
            </p>
            <input
              type="text"
              placeholder="Enter your LinkedIn name"
              style={{
                width: "100%",
                height: 50,
                borderRadius: 4,
                border: "1px solid #e2e5ed",
              }}
              // value={data.workplace}
              // onChange={handleChange}
              // name="workplace"
            />
          </div>
          <button
            type="submit"
            className="w-100 mt-5"
            style={{
              height: 50,
              backgroundColor: "white",
              borderRadius: 4,
              color: "#fbb017",
              border: "1px solid #fbb017",
            }}
          >
            Save
          </button>
        </form>
      </div>
    </div>
  );
};

export default DataDiri;
