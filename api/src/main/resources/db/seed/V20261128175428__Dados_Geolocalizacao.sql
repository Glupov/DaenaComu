INSERT INTO paises (nome, codigo_alpha2) VALUES
     ('Brasil', 'BR'),
     ('Estados Unidos', 'US'),
     ('Argentina', 'AR'),
     ('México', 'MX'),
     ('Japão', 'JP'),
     ('Espanha', 'ES'),
     ('Canadá', 'CA'),
     ('Alemanha', 'DE'),
     ('Austrália', 'AU'),
     ('Portugal', 'PT'),
     ('França', 'FR'),
     ('Itália', 'IT'),
     ('Reino Unido', 'GB'),
     ('China', 'CN'),
     ('Índia', 'IN'),
     ('Chile', 'CL'),
     ('Colômbia', 'CO'),
     ('Peru', 'PE'),
     ('Uruguai', 'UY'),
     ('Paraguai', 'PY'),
     ('África do Sul', 'ZA'),
     ('Coreia do Sul', 'KR'),
     ('Rússia', 'RU'),
     ('Suíça', 'CH'),
     ('Países Baixos', 'NL')
ON CONFLICT (codigo_alpha2) DO NOTHING;


-- ==========================================
-- BRASIL (Todos os 26 Estados + DF)
-- ==========================================
INSERT INTO estados (pais_id, nome, sigla)
SELECT p.id, e.nome, e.sigla
FROM paises p
    CROSS JOIN (VALUES
         ('Acre', 'AC'),
         ('Alagoas', 'AL'),
         ('Amapá', 'AP'),
         ('Amazonas', 'AM'),
         ('Bahia', 'BA'),
         ('Ceará', 'CE'),
         ('Distrito Federal', 'DF'),
         ('Espírito Santo', 'ES'),
         ('Goiás', 'GO'),
         ('Maranhão', 'MA'),
         ('Mato Grosso', 'MT'),
         ('Mato Grosso do Sul', 'MS'),
         ('Minas Gerais', 'MG'),
         ('Pará', 'PA'),
         ('Paraíba', 'PB'),
         ('Paraná', 'PR'),
         ('Pernambuco', 'PE'),
         ('Piauí', 'PI'),
         ('Rio de Janeiro', 'RJ'),
         ('Rio Grande do Norte', 'RN'),
         ('Rio Grande do Sul', 'RS'),
         ('Rondônia', 'RO'),
         ('Roraima', 'RR'),
         ('Santa Catarina', 'SC'),
         ('São Paulo', 'SP'),
         ('Sergipe', 'SE'),
         ('Tocantins', 'TO')
) AS e(nome, sigla)
WHERE p.codigo_alpha2 = 'BR'
  AND NOT EXISTS (
    SELECT 1 FROM estados est WHERE est.pais_id = p.id AND est.nome = e.nome
);

-- ==========================================
-- ESTADOS UNIDOS (20 Estados)
-- ==========================================
INSERT INTO estados (pais_id, nome, sigla)
SELECT p.id, e.nome, e.sigla
FROM paises p
    CROSS JOIN (VALUES
         ('Califórnia', 'CA'),
         ('Texas', 'TX'),
         ('Flórida', 'FL'),
         ('Nova York', 'NY'),
         ('Pensilvânia', 'PA'),
         ('Illinois', 'IL'),
         ('Ohio', 'OH'),
         ('Geórgia', 'GA'),
         ('Carolina do Norte', 'NC'),
         ('Michigan', 'MI'),
         ('Nova Jersey', 'NJ'),
         ('Virgínia', 'VA'),
         ('Washington', 'WA'),
         ('Arizona', 'AZ'),
         ('Massachusetts', 'MA'),
         ('Tennessee', 'TN'),
         ('Indiana', 'IN'),
         ('Missouri', 'MO'),
         ('Maryland', 'MD'),
         ('Colorado', 'CO')
) AS e(nome, sigla)
WHERE p.codigo_alpha2 = 'US'
  AND NOT EXISTS (
    SELECT 1 FROM estados est WHERE est.pais_id = p.id AND est.nome = e.nome
);

-- ==========================================
-- ARGENTINA (20 Províncias)
-- ==========================================
INSERT INTO estados (pais_id, nome, sigla)
SELECT p.id, e.nome, e.sigla
FROM paises p
    CROSS JOIN (VALUES
         ('Buenos Aires', 'BA'),
         ('Cidade Autônoma de Buenos Aires', 'CF'),
         ('Catamarca', 'CT'),
         ('Chaco', 'CC'),
         ('Chubut', 'CH'),
         ('Córdova', 'CB'),
         ('Corrientes', 'CR'),
         ('Entre Ríos', 'ER'),
         ('Formosa', 'FO'),
         ('Jujuy', 'JY'),
         ('La Pampa', 'LP'),
         ('La Rioja', 'LR'),
         ('Mendoza', 'MZ'),
         ('Misiones', 'MN'),
         ('Neuquén', 'NQ'),
         ('Río Negro', 'RN'),
         ('Salta', 'SA'),
         ('San Juan', 'SJ'),
         ('San Luis', 'SL'),
         ('Santa Cruz', 'SC')
) AS e(nome, sigla)
WHERE p.codigo_alpha2 = 'AR'
  AND NOT EXISTS (
    SELECT 1 FROM estados est WHERE est.pais_id = p.id AND est.nome = e.nome
);

-- ==========================================
-- MÉXICO (20 Estados)
-- ==========================================
INSERT INTO estados (pais_id, nome, sigla)
SELECT p.id, e.nome, e.sigla
FROM paises p
    CROSS JOIN (VALUES
         ('Aguascalientes', 'AG'),
         ('Baixa Califórnia', 'BC'),
         ('Baixa Califórnia do Sul', 'BS'),
         ('Campeche', 'CM'),
         ('Chiapas', 'CS'),
         ('Chihuahua', 'CH'),
         ('Cidade do México', 'CX'),
         ('Coahuila', 'CO'),
         ('Colima', 'CL'),
         ('Durango', 'DG'),
         ('Guanajuato', 'GT'),
         ('Guerrero', 'GR'),
         ('Hidalgo', 'HG'),
         ('Jalisco', 'JA'),
         ('México', 'EM'),
         ('Michoacán', 'MI'),
         ('Morelos', 'MO'),
         ('Nayarit', 'NA'),
         ('Novo Leão', 'NL'),
         ('Oaxaca', 'OA')
) AS e(nome, sigla)
WHERE p.codigo_alpha2 = 'MX'
  AND NOT EXISTS (
    SELECT 1 FROM estados est WHERE est.pais_id = p.id AND est.nome = e.nome
);

-- ==========================================
-- JAPÃO (20 Prefeituras - Códigos ISO 2 dígitos)
-- ==========================================
INSERT INTO estados (pais_id, nome, sigla)
SELECT p.id, e.nome, e.sigla
FROM paises p
    CROSS JOIN (VALUES
         ('Hokkaido', '01'),
         ('Aomori', '02'),
         ('Iwate', '03'),
         ('Miyagi', '04'),
         ('Akita', '05'),
         ('Yamagata', '06'),
         ('Fukushima', '07'),
         ('Ibaraki', '08'),
         ('Tochigi', '09'),
         ('Gunma', '10'),
         ('Saitama', '11'),
         ('Chiba', '12'),
         ('Tóquio', '13'),
         ('Kanagawa', '14'),
         ('Niigata', '15'),
         ('Aichi', '23'),
         ('Quioto', '26'),
         ('Osaka', '27'),
         ('Hyogo', '28'),
         ('Fukuoka', '40')
) AS e(nome, sigla)
WHERE p.codigo_alpha2 = 'JP'
  AND NOT EXISTS (
    SELECT 1 FROM estados est WHERE est.pais_id = p.id AND est.nome = e.nome
);

-- ==========================================
-- ESPANHA (20 Províncias)
-- ==========================================
INSERT INTO estados (pais_id, nome, sigla)
SELECT p.id, e.nome, e.sigla
    FROM paises p
    CROSS JOIN (VALUES
         ('Álava', 'VI'),
         ('Albacete', 'AB'),
         ('Alicante', 'A'),
         ('Almería', 'AL'),
         ('Astúrias', 'O'),
         ('Ávila', 'AV'),
         ('Badajoz', 'BA'),
         ('Barcelona', 'B'),
         ('Burgos', 'BU'),
         ('Cáceres', 'CC'),
         ('Cádiz', 'CA'),
         ('Cantábria', 'S'),
         ('Castellón', 'CS'),
         ('Cidade Real', 'CR'),
         ('Córdova', 'CO'),
         ('Corunha', 'C'),
         ('Cuenca', 'CU'),
         ('Girona', 'GI'),
         ('Granada', 'GR'),
         ('Madrid', 'M')
) AS e(nome, sigla)
WHERE p.codigo_alpha2 = 'ES'
  AND NOT EXISTS (
    SELECT 1 FROM estados est WHERE est.pais_id = p.id AND est.nome = e.nome
);


-- ==========================================
-- BRASIL (Todos os 26 Estados + DF)
-- ==========================================
INSERT INTO estados (pais_id, nome, sigla)
SELECT p.id, e.nome, e.sigla
FROM paises p
         CROSS JOIN (VALUES
                         ('Acre', 'AC'),
                         ('Alagoas', 'AL'),
                         ('Amapá', 'AP'),
                         ('Amazonas', 'AM'),
                         ('Bahia', 'BA'),
                         ('Ceará', 'CE'),
                         ('Distrito Federal', 'DF'),
                         ('Espírito Santo', 'ES'),
                         ('Goiás', 'GO'),
                         ('Maranhão', 'MA'),
                         ('Mato Grosso', 'MT'),
                         ('Mato Grosso do Sul', 'MS'),
                         ('Minas Gerais', 'MG'),
                         ('Pará', 'PA'),
                         ('Paraíba', 'PB'),
                         ('Paraná', 'PR'),
                         ('Pernambuco', 'PE'),
                         ('Piauí', 'PI'),
                         ('Rio de Janeiro', 'RJ'),
                         ('Rio Grande do Norte', 'RN'),
                         ('Rio Grande do Sul', 'RS'),
                         ('Rondônia', 'RO'),
                         ('Roraima', 'RR'),
                         ('Santa Catarina', 'SC'),
                         ('São Paulo', 'SP'),
                         ('Sergipe', 'SE'),
                         ('Tocantins', 'TO')
) AS e(nome, sigla)
WHERE p.codigo_alpha2 = 'BR'
  AND NOT EXISTS (
    SELECT 1 FROM estados est WHERE est.pais_id = p.id AND est.nome = e.nome
);

-- ==========================================
-- ESTADOS UNIDOS (20 Estados)
-- ==========================================
INSERT INTO estados (pais_id, nome, sigla)
SELECT p.id, e.nome, e.sigla
FROM paises p
         CROSS JOIN (VALUES
                         ('Califórnia', 'CA'),
                         ('Texas', 'TX'),
                         ('Flórida', 'FL'),
                         ('Nova York', 'NY'),
                         ('Pensilvânia', 'PA'),
                         ('Illinois', 'IL'),
                         ('Ohio', 'OH'),
                         ('Geórgia', 'GA'),
                         ('Carolina do Norte', 'NC'),
                         ('Michigan', 'MI'),
                         ('Nova Jersey', 'NJ'),
                         ('Virgínia', 'VA'),
                         ('Washington', 'WA'),
                         ('Arizona', 'AZ'),
                         ('Massachusetts', 'MA'),
                         ('Tennessee', 'TN'),
                         ('Indiana', 'IN'),
                         ('Missouri', 'MO'),
                         ('Maryland', 'MD'),
                         ('Colorado', 'CO')
) AS e(nome, sigla)
WHERE p.codigo_alpha2 = 'US'
  AND NOT EXISTS (
    SELECT 1 FROM estados est WHERE est.pais_id = p.id AND est.nome = e.nome
);

-- ==========================================
-- ARGENTINA (20 Províncias)
-- ==========================================
INSERT INTO estados (pais_id, nome, sigla)
SELECT p.id, e.nome, e.sigla
FROM paises p
         CROSS JOIN (VALUES
                         ('Buenos Aires', 'BA'),
                         ('Cidade Autônoma de Buenos Aires', 'CF'),
                         ('Catamarca', 'CT'),
                         ('Chaco', 'CC'),
                         ('Chubut', 'CH'),
                         ('Córdova', 'CB'),
                         ('Corrientes', 'CR'),
                         ('Entre Ríos', 'ER'),
                         ('Formosa', 'FO'),
                         ('Jujuy', 'JY'),
                         ('La Pampa', 'LP'),
                         ('La Rioja', 'LR'),
                         ('Mendoza', 'MZ'),
                         ('Misiones', 'MN'),
                         ('Neuquén', 'NQ'),
                         ('Río Negro', 'RN'),
                         ('Salta', 'SA'),
                         ('San Juan', 'SJ'),
                         ('San Luis', 'SL'),
                         ('Santa Cruz', 'SC')
) AS e(nome, sigla)
WHERE p.codigo_alpha2 = 'AR'
  AND NOT EXISTS (
    SELECT 1 FROM estados est WHERE est.pais_id = p.id AND est.nome = e.nome
);

-- ==========================================
-- MÉXICO (20 Estados)
-- ==========================================
INSERT INTO estados (pais_id, nome, sigla)
SELECT p.id, e.nome, e.sigla
FROM paises p
         CROSS JOIN (VALUES
                         ('Aguascalientes', 'AG'),
                         ('Baixa Califórnia', 'BC'),
                         ('Baixa Califórnia do Sul', 'BS'),
                         ('Campeche', 'CM'),
                         ('Chiapas', 'CS'),
                         ('Chihuahua', 'CH'),
                         ('Cidade do México', 'CX'),
                         ('Coahuila', 'CO'),
                         ('Colima', 'CL'),
                         ('Durango', 'DG'),
                         ('Guanajuato', 'GT'),
                         ('Guerrero', 'GR'),
                         ('Hidalgo', 'HG'),
                         ('Jalisco', 'JA'),
                         ('México', 'EM'),
                         ('Michoacán', 'MI'),
                         ('Morelos', 'MO'),
                         ('Nayarit', 'NA'),
                         ('Novo Leão', 'NL'),
                         ('Oaxaca', 'OA')
) AS e(nome, sigla)
WHERE p.codigo_alpha2 = 'MX'
  AND NOT EXISTS (
    SELECT 1 FROM estados est WHERE est.pais_id = p.id AND est.nome = e.nome
);

-- ==========================================
-- JAPÃO (20 Prefeituras - Códigos ISO 2 dígitos)
-- ==========================================
INSERT INTO estados (pais_id, nome, sigla)
SELECT p.id, e.nome, e.sigla
FROM paises p
         CROSS JOIN (VALUES
                         ('Hokkaido', '01'),
                         ('Aomori', '02'),
                         ('Iwate', '03'),
                         ('Miyagi', '04'),
                         ('Akita', '05'),
                         ('Yamagata', '06'),
                         ('Fukushima', '07'),
                         ('Ibaraki', '08'),
                         ('Tochigi', '09'),
                         ('Gunma', '10'),
                         ('Saitama', '11'),
                         ('Chiba', '12'),
                         ('Tóquio', '13'),
                         ('Kanagawa', '14'),
                         ('Niigata', '15'),
                         ('Aichi', '23'),
                         ('Quioto', '26'),
                         ('Osaka', '27'),
                         ('Hyogo', '28'),
                         ('Fukuoka', '40')
) AS e(nome, sigla)
WHERE p.codigo_alpha2 = 'JP'
  AND NOT EXISTS (
    SELECT 1 FROM estados est WHERE est.pais_id = p.id AND est.nome = e.nome
);

-- ==========================================
-- ESPANHA (20 Províncias)
-- ==========================================
INSERT INTO estados (pais_id, nome, sigla)
SELECT p.id, e.nome, e.sigla
FROM paises p
         CROSS JOIN (VALUES
                         ('Álava', 'VI'),
                         ('Albacete', 'AB'),
                         ('Alicante', 'A'),
                         ('Almería', 'AL'),
                         ('Astúrias', 'O'),
                         ('Ávila', 'AV'),
                         ('Badajoz', 'BA'),
                         ('Barcelona', 'B'),
                         ('Burgos', 'BU'),
                         ('Cáceres', 'CC'),
                         ('Cádiz', 'CA'),
                         ('Cantábria', 'S'),
                         ('Castellón', 'CS'),
                         ('Cidade Real', 'CR'),
                         ('Córdova', 'CO'),
                         ('Corunha', 'C'),
                         ('Cuenca', 'CU'),
                         ('Girona', 'GI'),
                         ('Granada', 'GR'),
                         ('Madrid', 'M')
) AS e(nome, sigla)
WHERE p.codigo_alpha2 = 'ES'
  AND NOT EXISTS (
    SELECT 1 FROM estados est WHERE est.pais_id = p.id AND est.nome = e.nome
);
