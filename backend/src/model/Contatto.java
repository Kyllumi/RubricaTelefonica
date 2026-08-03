package model;

import java.util.List;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.Table;

import lombok.*;

@Data
@AllArgsConstructor
@NoArgsConstructor
@ToString
@Builder

@Entity
@Table(name = "contatto")
public class Contatto {
	@Column(name="nome", nullable=false)
	private String nome;
	@Column(name="cognome", nullable=false)
	private String cognome;
	@Column(name="telefono", nullable=false)
	private String telefono;
	@Id
	private String email;
}

