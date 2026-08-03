package controller;

import java.util.ArrayList;
import java.util.List;

import org.hibernate.Session;
import org.hibernate.Transaction;

import model.Contatto;
import model.HibernateUtil;
import model.Utente;

public class Dao {
	public static Utente verificaEmail(String email){
	    Session session = HibernateUtil.openSession();
	    Utente risultato = null;
	    try {
	        risultato = session.find(Utente.class, email);
	    } catch (Exception e) {
	        risultato = null;
	        e.printStackTrace();
	    } finally {
	        session.close();
	    }
	    return risultato;
	}
	
	public static List<Contatto> getAll() {
		List<Contatto> risultato = new ArrayList<Contatto>();
		Session session = HibernateUtil.openSession();
		try {
			String hql = "FROM Contatto";
			risultato = session.createQuery(hql, Contatto.class).getResultList();

		} catch (Exception e) {
			risultato = null;
			e.printStackTrace();
		} finally {
			session.close();
		}
		return risultato;
	}
	
	public static List<Utente> getAllU() {
		List<Utente> risultato = new ArrayList<Utente>();
		Session session = HibernateUtil.openSession();
		try {
			String hql = "FROM Utente";
			risultato = session.createQuery(hql, Utente.class).getResultList();

		} catch (Exception e) {
			risultato = null;
			e.printStackTrace();
		} finally {
			session.close();
		}
		return risultato;
	}

	public static boolean inserimento(Object o) {
		Session session = HibernateUtil.openSession();
		Transaction tx = null;
		boolean rit = true;
		try {
			tx = session.beginTransaction();
			session.save(o); // serializable ------
			tx.commit();
		} catch (Exception e) {
			rit = false;
			if (tx != null)
				tx.rollback();
			e.printStackTrace();
		} finally {
			session.close();
		}
		return rit;
	}

	public static boolean elimina(String email) {
		Session session = HibernateUtil.openSession();
		Transaction tx = null;
		boolean rit = true;
		try {
			tx = session.beginTransaction();
			session.delete(session.find(Contatto.class, email)); // serializable
																	// ------
			tx.commit();
		} catch (Exception e) {
			rit = false;
			if (tx != null)
				tx.rollback();
			e.printStackTrace();
		} finally {
			session.close();
		}
		return rit;
	}

	public static boolean modifica(String email, Contatto c) {
		Session session = HibernateUtil.openSession();
		Transaction tx = null;
		boolean rit = true;
		try {
			tx = session.beginTransaction();
			session.update(c); // serializable ------
			tx.commit();
		} catch (Exception e) {
			rit = false;
			if (tx != null)
				tx.rollback();
			e.printStackTrace();
		} finally {
			session.close();
		}
		return rit;
	}
}
