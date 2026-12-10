package com.daenacomu.api.models;

import com.daenacomu.api.enums.ModalidadeCurso;
import com.daenacomu.api.enums.StatusInscricaoCurso;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.annotations.UuidGenerator;
import org.hibernate.type.SqlTypes;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "cursos")
@Getter
@Setter
@NoArgsConstructor
public class CursoModel extends BaseModel{

    @Id
    @GeneratedValue
    @UuidGenerator(style = UuidGenerator.Style.VERSION_7)
    @Column(name = "id", nullable = false,updatable = false)
    private UUID id;

    @Column(name = "nome", nullable = false)
    private String nome;

    @Column(name = "descricao", nullable = false)
    private String descricao;

    @Column(name = "imagem_url", nullable = false)
    private String imagem;

    @Column(name = "url_inscricao", nullable = false)
    private String url;

    @Column(name = "requisitos", nullable = false)
    private String requisitos;

    @Enumerated(EnumType.STRING)
    @JdbcTypeCode(SqlTypes.NAMED_ENUM)
    @Column(name = "modalidade", nullable = false)
    private ModalidadeCurso modalidade;

    @Enumerated(EnumType.STRING)
    @JdbcTypeCode(SqlTypes.NAMED_ENUM)
    @Column(name = "status_inscricao", nullable = false)
    private StatusInscricaoCurso status;

    @Column(name = "data_publicacao")
    Instant dataPublicacao;

    @Column(name = "prazo_inscricao")
    private Instant prazoInscricao;

    @Column(name = "carga_horaria_minutos")
    private Integer cargaHoraria;
    @ManyToOne
    @JoinColumn(name = "instituicao_id", nullable = false)
    private InstituicaoModel instituicao;

    @ManyToOne
    @JoinColumn(name = "unidade_id")
    private UnidadeModel unidade;

    @ManyToMany()
    @JoinTable(name = "areas_cursos",
            joinColumns = @JoinColumn(name = "curso_id"),
            inverseJoinColumns = @JoinColumn(name = "area_id")
    )
    private List<AreaModel> areas;

    @ManyToMany(mappedBy = "cursos")
    private List<CarreiraModel> carreiras;

    @OneToMany(mappedBy = "curso")
    private List<ConteudoModel> conteudos;

    @OneToMany(mappedBy = "curso")
    private List<AvaliacaoModel> avaliacoes;





}
