import { useNavigate } from "react-router-dom";

import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from 'axios';


function UpdateClient() {
    const { id } = useParams();
    const navigate = useNavigate()

    const goToListe = () => {
        navigate('/liste')
    }
    const [client, setClient] = useState({
        numCompte: '',
        nom: '',
        solde: ''

    });
    const [message, setMessage] = useState('');

    useEffect(() => {
        axios.get(`http://localhost:5000/api/clients/${id}`)
        .then (res => setClient(res.data))
        .catch (err => console.error(err));
    }, [id]);

    const handleUpdate = (e) =>{
        e.preventDefault();
        axios.put(`http://localhost:5000/api/clients/${id}`, client)
            .then(res => {
                // setMessage("Modification réussie");

                 navigate('/liste', {state: {successMsg: "Modification reussie"}});
            })
            .catch(() => setMessage("Modification échouée"));
    }

    return (
        <>
            <h1 className="text-center mb-5 text-white">Modifier le client n° {id}</h1>

            <form action="" onSubmit={handleUpdate}>

                <div className="card p-4 w-50 mx-auto">

                <div className="d-flex align-items-center mb-3 mt-3">
                    <label className="me-3" style={{ width: "120px" }}>Num Compte: </label>
                    <div className="form-outline" >
                        <input disabled type="text" className="form-control" value={client.numCompte}
                        onChange={e => setClient({...client, numCompte: e.target.value})}/>
                    </div>
                </div>

                <div className="d-flex align-items-center mb-3">
                    <label className="me-3" style={{ width: "120px" }}>Nom: </label>
                    <div className="form-outline" >
                        <input type="text" className="form-control" value={client.nom}
                        onChange={e => setClient({...client, nom: e.target.value})} />
                    </div>
                </div>

                <div className="d-flex align-items-center mb-3">
                    <label className="me-3" style={{ width: "120px" }}>Solde: </label>
                    <div className="form-outline" >
                        <input type="number" placeholder="0" className="form-control" value={client.solde}
                        onChange={e => setClient({...client, solde: e.target.value})} />
                    </div>
                </div>

                <div className="d-flex align-items-center mt-4 mb-5 gap-5" style={{ marginLeft: "140px" }}>
                    <button onClick={goToListe} className="btn btn-outline-dark">Annuler</button>
                    <button className="btn btn-success" type="submit">Modifier</button>

                </div>
            </div>
            </form>
             {message && <p>{message}</p>}
        </>
    )
}

export default UpdateClient;