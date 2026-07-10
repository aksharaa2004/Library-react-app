import React, { useState } from 'react'
import NavBar from './NavBar'

const ViewBook = () => {
        const[data,changeData]=useState(
            [
                {"name":"Harry Potter","avatar":"https://cdn1.bookmanager.com/i/m?b=obMp0ad05yoJo6imq4M2fg&cb=1710595016","price":340},
                {"name":"House of Earth and Blood","avatar":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNh3Sl5gKi8f7FBzTpOrRqbdh0xN8hr795WL4Hqgnumg&s=10","price":340},
                {"name":"The Last Time I Was Me","avatar":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDBJ8JgHXi0vkrcV4OT8nxgy56jmFGNXc1cKr0zQWMYg&s=10","price":340},
                {"name":"End of Story","avatar":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJBhtqJeJaqWMLHX3hrMXRMnQDB2q_Sh2lzRDNBL-f3Q&s=10","price":340},
                {"name":"Not Excatly a Love Story","avatar":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHYAm7DhjPdOxXgn3NRGo1CDJ6rvgVuwIQtmKIFhvH8hExRBklXTpQ_oQ&s=10","price":340},
                {"name":"Throne of Glass","avatar":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTL29qmWXQE5kKN3uW2vlXQvCOp3hfbOCI5CYXsk1HaBkhNqz7Hrq-jrio&s=10","price":340},
                {"name":"Where the wildflower grow","avatar":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2r-dYUVRupx3__WCIrAj6nvXk9RY0w0WT6ziWgu8w8rMjB1WSBTTgy24&s=10","price":340}
            ]
        )
  return (
    <div>
        <NavBar/>
        <div classNameName="container" style={{padding:10,margin:50}}>
            <h1 style={{ color: "blue", marginBottom: 50,  }}>
            ViewBooks
            </h1>

        <div className="container">
            <div className="row">
                <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                    <div className="row g-3">
                        {data.map((value,index) =>
                        {
                            return(
                                <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">
                           <div class="card">
                            <img src={value.avatar} height={400} alt="..."/>
                            <div class="card-body">
                                <h5 class="card-title">{value.name}</h5>
                                <p class="card-text">{value.price}</p>
                                <a href="#" class="btn btn-primary">Cart</a>
                            </div>
                            </div>
                        </div>
                            )
                        }
                        )}
                       
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </div>

   
  )
}

export default ViewBook