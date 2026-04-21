import { useMemo, useState,useEffect } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import axios from 'axios';
// const data = [
//     { name: "A", valeur: 10 },
//     { name: "B", valeur: 20 }
// ];

function Chart() {
    const [stats, setStats] = useState({total : 0, minimal: 0, maximal:0});
    const [dataGraph, setDataGraph] = useState([]);

    useEffect(() => {
        axios.get('http://localhost:5000/api/clients/stats')
            .then(res => setStats(res.data))
            .catch(err => console.error("Erreur stats: ", err));
        axios.get('http://localhost:5000/api/clients')
            .then(res => setDataGraph(res.data))
            .catch(err => console.error(err));
    }, []);


    // const data = {
    //     total: 125000,
    //     min: 5000,
    //     max: 45000
    // };

    // const chartData = useMemo(() => [
    //     { name: "Total", valeur: data.total, couleur: "#0d6efd" },
    //     { name: "Min", valeur: data.min, couleur: "#dc3545" },
    //     { name: "Max", valeur: data.max, couleur: "#198754" }
    // ], []);
    return (
        <div className="container mt-4">
            {/* <h2 className="text-center mb-4">Bilan des Comptes Bancaires</h2> */}
            {/* CARDS */}
            <div className="row g-3 mb-4">

                <div className="col-md-4">
                    <div className="card shadow-sm p-3 border-1 bg-dark" style={{ border: "white solid 1px" }}>
                        <h6 className="text-white">Solde Total</h6>
                        <h3 className="text-primary">{stats.total} Ar</h3>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card shadow-sm p-3 border-1 bg-dark" style={{ border: "white solid 1px" }}>
                        <h6 className="text-white">Solde Minimum</h6>
                        <h3 className="text-danger">{stats.minimal} Ar</h3>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card shadow-sm p-3 border-1 bg-dark" style={{ border: "white solid 1px" }}>
                        <h6 className="text-white">Solde Maximum</h6>
                        <h3 className="text-success">{stats.maximal} Ar</h3>
                    </div>
                </div>

            </div>

            <div className="card shadow-sm p-4 bg-dark" style={{border: "white solid 2px"}}>
                <h5 className="mb-3 text-white">Analyse des soldes</h5>

                <ResponsiveContainer width="100%" height={300} >
                    <BarChart data={dataGraph}>

                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="nom" stroke="white" />
                        <YAxis stroke="white" />
                        <Tooltip contentStyle={{ backgroundColor: '#333', border: 'none'}} />
                        <Bar dataKey="solde" fill="#3498db"/> 
                       
                       
                        {/* <XAxis dataKey="name" stroke="white"/>
                        <YAxis stroke="white" />
                        <Tooltip />

                        <Bar dataKey="valeur" >
                            {chartData.map((entry, index) => (
                                <Cell
                                    key={index}
                                    fill={
                                        entry.couleur
                                    }
                                />
                            ))} */}
                        {/* </Bar> */}

                    </BarChart>
                </ResponsiveContainer>
            </div>

        </div>
    );
}

export default Chart;