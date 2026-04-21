import "bootstrap-icons/font/bootstrap-icons.css";
import { useState, useEffect} from 'react';
import axios from 'axios';

import { useNavigate, useLocation } from "react-router-dom";

function Table() {
    const location = useLocation();
    const [clients, setClients] = useState([]);
    const [message, setMessage] = useState('');
    const [statusMsg, setStatusMsg] = useState(location.state?.successMsg || "");
    const navigate = useNavigate()

    
 
    useEffect(() => {
        chargerClients();
    }, []);
    useEffect(() => {
        if(statusMsg !== "") {
            const timer = setTimeout(() => {
                setStatusMsg("");
            }, 2000);

            return ()=> clearTimeout(timer);
        }
    }, [statusMsg]);

    const chargerClients = () =>{
        axios.get('http://localhost:5000/api/clients')
        .then(res => {
            setClients(res.data);
        })
        .catch(err => {
            console.error("Erreur lors du chargement:", err);
        });
    };

    const handleDelete = (id) => {
        if(window.confirm("Supprimer ce client ?")){
            axios.delete(`http://localhost:5000/api/clients/${id}`)
            .then(res => {
                setStatusMsg("Suppression réussie");
                chargerClients();
            })
            .catch(() => setStatusMsg("Suppression echouée"));
        }
    };
    const handleEdit = (client) =>{
        
        const nouveauNom = prompt("Nouveau nom : ", client.nom);
        const nouveauSolde = prompt("Nouveau solde: ", client.solde);

        if(nouveauNom && nouveauSolde) {
           
            axios.put(`http://localhost:5000/api/clients/${client.id}`, {
                numCompte: client.numCompte,
                nom: nouveauNom,
                solde: nouveauSolde
            })
            .then(res => {
                chargerClients();
                
               setStatusMsg(res.data.message);
                
                
            })
            .catch(() => setStatusMsg("Modification échouée"));
        }
        else if(!verif){
            alert('Erreur: ID EST INTROUVABLE');
        }
    }
    
    const calculObs = (solde) => {
        if(solde < 1000) return {texte: "Insuffisant", couleur: "red"};
        if(solde >= 1000 && solde <= 5000) return {texte: "Moyen", couleur: "orange"};
        if(solde > 5000) return {texte: "Elevé", couleur: "green"};
        return {texte: "", couleur:"black"};
    };


    const goToAddClient = () => {
        navigate('/addClient')
    }

    const goToUpdate = () => {
        navigate('/UpdateClient')
    }
    return (
        <>
            <div className="d-flex justify-content-between ps-5 pe-5">

                <button onClick={goToAddClient} className="btn btn-success ms-5 mb-4 d-flex align-items-center gap-3">
                    <i className="bi bi-person-plus"> </i>
                    Nouveau Client
                </button>

                <div className="input-group w-25" style={{ height: "40px" }}>
                    <input type="search" className="form-control rounded" placeholder="Search" />
                    <button type="button" className="btn btn-outline-primary">search</button>
                </div>

            </div>
            {/* {clients.length >0 && console.log("Clés:", Object.keys(clients[0]))} */}

            <table className="table align-middle text-center custom-table">
                <thead>
                    <tr>
                        <th scope="col" className="text-white">Numéro Compte</th>
                        <th scope="col" className="text-white">Nom</th>
                        <th scope="col" className="text-white">Solde</th>
                        <th scope="col" className="text-white">Observation</th>
                        <th scope="col" className="text-white">Action</th>
                    </tr>
                </thead>

                <tbody>
                    {clients.map((client) => {
                        const obs = calculObs(client.solde);
                        return (
                          <tr key={client.id}>
                            <td>{client.numCompte}</td>
                            <td>{client.nom}</td>
                            <td>{client.solde}</td>
                            <td
                              style={{ color: obs.couleur, fontWeight: "bold" }}
                            >
                              {obs.texte}
                            </td>
                            <td>
                              <div className="d-flex justify-content-center gap-3 ">
                                <button
                                onClick={() => navigate(`/UpdateClient/${client.id}`)}
                                //   onClick={goToUpdate}
                                    // onClick={ () => handleEdit(client)}
                                  className="btn btn-outline-primary btn-sm px-3"
                                >
                                  <i className="bi bi-pencil"></i>
                                </button>
                                <button className="btn btn-outline-danger btn-sm px-3" onClick={() => handleDelete(client.id)}>
                                  <i className="bi bi-trash3"></i>
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                    })}

                   
                </tbody>
            </table>

            {statusMsg && (
                <p style={{ 
                marginTop: '20px',
                fontWeight:'bold',
                fontSize: '40px',
                textAlign: 'center',
                color: 'green'
                }}>
                    {statusMsg}
                </p>
            )}
            {/* {message && <p>{message}</p>} */}
        </>
    );
}

export default Table;