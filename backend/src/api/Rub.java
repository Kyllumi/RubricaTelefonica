package api;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import javax.ws.rs.Consumes;
import javax.ws.rs.DELETE;
import javax.ws.rs.GET;
import javax.ws.rs.POST;
import javax.ws.rs.PUT;
import javax.ws.rs.Path;
import javax.ws.rs.PathParam;
import javax.ws.rs.Produces;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.ws.rs.core.Response.Status;
import controller.Dao;
import model.Contatto;
import model.Utente;

@Path("/rubrica")
public class Rub {

	@GET
	@Path("/contatti")
	@Produces(MediaType.APPLICATION_JSON)
	public List<Contatto> get() {
		return Dao.getAll();
	};
	
	@GET
	@Path("/utenti")
	@Produces(MediaType.APPLICATION_JSON)
	public List<Utente> getU() {
		return Dao.getAllU();
	};


	@Path("/login")
	@POST
	@Produces(MediaType.APPLICATION_JSON)
	@Consumes(MediaType.APPLICATION_JSON)
	public Response login(Utente u) {
	    Map<String, String> risposta = new HashMap<String, String>();
	    try {
	        Utente utenteLoggato = Dao.verificaEmail(u.getEmail());
	        if (utenteLoggato != null && utenteLoggato.getPassword().equals(u.getPassword())) {
	        	utenteLoggato.setPassword("");
	            risposta.put("msg", "ACCESSO EFFETTUATO CON SUCCESSO");
	            return Response.status(Status.OK).entity(risposta).build();
	        } else {
	            risposta.put("msg", "ACCESSO FALLITO");
	            return Response.status(Status.UNAUTHORIZED).entity(risposta).build();
	        }
	    } catch (Exception e) {
	        risposta.put("msg", "ACCESSO NON EFFETTUATO " + e.getMessage());
	        return Response.status(Status.INTERNAL_SERVER_ERROR).entity(risposta).build();
	    }
	}

	@Path("/newcontatto")
	@POST
	@Produces(MediaType.APPLICATION_JSON)
	@Consumes(MediaType.APPLICATION_JSON)
	public Response inserimento(Contatto c) {
		Map<String, String> risposta = new HashMap<String, String>();
		try {
			if (Dao.inserimento(c)) {
				risposta.put("msg", "INSERIMENTO EFFETTUATO CON SUCCESSO");
				return Response.status(Status.OK).entity(risposta).build();
			} else {
				risposta.put("msg", "INSERIMENTO FALLITO");
				return Response.status(Status.BAD_REQUEST).entity(risposta).build();
			}
		} catch (Exception e) {
			risposta.put("msg", "INSERIMENTO NON EFFETTUATO" + e.getMessage());
			return Response.status(Status.INTERNAL_SERVER_ERROR).entity(risposta).build();
		}
	}

	@Path("/elimina/{email}")
	@DELETE
	@Produces(MediaType.APPLICATION_JSON)
	public Response elimina(@PathParam("email") String email) {
		Map<String, String> risposta = new HashMap<String, String>();
		try {
			if (Dao.elimina(email) == true) {
				risposta.put("msg", "ELIMINAZIONE EFFETTUATA CON SUCCESSO");
				return Response.status(Status.OK).entity(risposta).build();
			} else {
				risposta.put("msg", "ELIMINAZIONE FALLITA");
				return Response.status(Status.BAD_REQUEST).entity(risposta).build();
			}
		} catch (Exception e) {
			risposta.put("msg", "ELIMINAZIONE NON EFFETTUATA" + e.getMessage());
			return Response.status(Status.INTERNAL_SERVER_ERROR).entity(risposta).build();
		}

	}

	// Modifica contatto
	@Path("/contatti/{email}")
	@PUT
	@Produces(MediaType.APPLICATION_JSON)
	@Consumes(MediaType.APPLICATION_JSON)
	public Response modifica(@PathParam("email") String email, Contatto c) {
		Map<String, String> risposta = new HashMap<String, String>();
		try {
			if (Dao.modifica(email, c) == true) {
				risposta.put("msg", "MODIFICA EFFETTUATA CON SUCCESSO");
				return Response.status(Status.OK).entity(risposta).build();
			} else {
				risposta.put("msg", "MODIFICA FALLITA");
				return Response.status(Status.BAD_REQUEST).entity(risposta).build();
			}
		} catch (Exception e) {
			risposta.put("msg", "MODIFICA NON EFFETTUATA" + e.getMessage());
			return Response.status(Status.INTERNAL_SERVER_ERROR).entity(risposta).build();
		}
	}
}
