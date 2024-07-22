create table failed_jobs
(
    id         bigint unsigned auto_increment
        primary key,
    uuid       varchar(255)                        not null,
    connection text                                not null,
    queue      text                                not null,
    payload    longtext                            not null,
    exception  longtext                            not null,
    failed_at  timestamp default CURRENT_TIMESTAMP not null,
    constraint uuid
        unique (uuid)
)
    collate = utf8mb4_unicode_ci;

create table migrations
(
    id        int unsigned auto_increment
        primary key,
    migration varchar(255) not null,
    batch     int          not null
)
    collate = utf8mb4_unicode_ci;

create table operations
(
    id         bigint unsigned auto_increment
        primary key,
    nom        varchar(250) not null,
    created_at timestamp    null,
    updated_at timestamp    null
)
    collate = utf8mb4_unicode_ci;

create table options
(
    id         bigint unsigned auto_increment
        primary key,
    nom        varchar(100) not null,
    created_at timestamp    null,
    updated_at timestamp    null
)
    collate = utf8mb4_unicode_ci;

create table password_reset_tokens
(
    email      varchar(255) not null
        primary key,
    token      varchar(255) not null,
    created_at timestamp    null
)
    collate = utf8mb4_unicode_ci;

create table personal_access_tokens
(
    id             bigint unsigned auto_increment
        primary key,
    tokenable_type varchar(255)    not null,
    tokenable_id   bigint unsigned not null,
    name           varchar(255)    not null,
    token          varchar(64)     not null,
    abilities      text            null,
    last_used_at   timestamp       null,
    expires_at     timestamp       null,
    created_at     timestamp       null,
    updated_at     timestamp       null,
    constraint token
        unique (token)
)
    collate = utf8mb4_unicode_ci;

create index personal_access_tokens_tokenable_type_tokenable_id_index
    on personal_access_tokens (tokenable_type, tokenable_id);

create table types
(
    id         bigint unsigned auto_increment
        primary key,
    nom        varchar(250) not null,
    created_at timestamp    null,
    updated_at timestamp    null
)
    collate = utf8mb4_unicode_ci;

create table users
(
    id                bigint unsigned auto_increment
        primary key,
    name              varchar(255) not null,
    firstname         varchar(255) not null,
    role              varchar(255) not null,
    email             varchar(255) not null,
    email_verified_at timestamp    null,
    password          varchar(255) not null,
    remember_token    varchar(100) null,
    created_at        timestamp    null,
    updated_at        timestamp    null,
    tel               varchar(200) not null,
    constraint email
        unique (email)
)
    collate = utf8mb4_unicode_ci;

create table villes
(
    id         bigint unsigned auto_increment
        primary key,
    nom        varchar(250) not null,
    created_at timestamp    null,
    updated_at timestamp    null
)
    collate = utf8mb4_unicode_ci;

create table biens
(
    id                 bigint unsigned auto_increment
        primary key,
    user_id            bigint unsigned not null,
    type_id            bigint unsigned not null,
    operation_id       bigint unsigned not null,
    ville_id           bigint unsigned not null,
    titre              varchar(255)    not null,
    description        text            not null,
    adresse            varchar(255)    not null,
    superficie         double(8, 2)    not null,
    prix               decimal(10, 2)  not null,
    statut             tinyint(1)      not null,
    annee_construction date            null,
    created_at         timestamp       null,
    updated_at         timestamp       null,
    constraint biens_ibfk_1
        foreign key (user_id) references users (id)
            on delete cascade,
    constraint biens_ibfk_2
        foreign key (type_id) references types (id)
            on delete cascade,
    constraint biens_ibfk_3
        foreign key (operation_id) references operations (id)
            on delete cascade,
    constraint biens_ibfk_4
        foreign key (ville_id) references villes (id)
            on delete cascade
)
    collate = utf8mb4_unicode_ci;

create table appartements
(
    id          bigint unsigned auto_increment
        primary key,
    bien_id     bigint unsigned not null,
    etage       int             not null,
    nbrchambres int             not null,
    created_at  timestamp       null,
    updated_at  timestamp       null,
    constraint appartements_ibfk_1
        foreign key (bien_id) references biens (id)
            on delete cascade
)
    collate = utf8mb4_unicode_ci;

create index bien_id
    on appartements (bien_id);

create table bien_option
(
    bien_id   bigint unsigned not null,
    option_id bigint unsigned not null,
    primary key (bien_id, option_id),
    constraint bien_option_ibfk_1
        foreign key (bien_id) references biens (id)
            on delete cascade,
    constraint bien_option_ibfk_2
        foreign key (option_id) references options (id)
            on delete cascade
)
    collate = utf8mb4_unicode_ci;

create index option_id
    on bien_option (option_id);

create index operation_id
    on biens (operation_id);

create index type_id
    on biens (type_id);

create index user_id
    on biens (user_id);

create definer = root@localhost trigger add_to_publications
    after insert
    on biens
    for each row
BEGIN
    INSERT INTO publications (validation, bien_id, created_at, updated_at)
    VALUES (0, NEW.id, NOW(), NOW());
END;

create table favoris
(
    id         bigint unsigned auto_increment
        primary key,
    user_id    bigint unsigned not null,
    bien_id    bigint unsigned not null,
    created_at timestamp       null,
    updated_at timestamp       null,
    constraint favoris_ibfk_1
        foreign key (bien_id) references biens (id)
            on delete cascade,
    constraint favoris_ibfk_2
        foreign key (user_id) references users (id)
            on delete cascade
)
    collate = utf8mb4_unicode_ci;

create index bien_id
    on favoris (bien_id);

create index user_id
    on favoris (user_id);

create table maisons
(
    id            bigint unsigned auto_increment
        primary key,
    bien_id       bigint unsigned not null,
    nbrchambres   int             not null,
    nbrsallesbain int             not null,
    created_at    timestamp       null,
    updated_at    timestamp       null,
    nbrgarage     int             null,
    constraint maisons_ibfk_1
        foreign key (bien_id) references biens (id)
            on delete cascade
)
    collate = utf8mb4_unicode_ci;

create index bien_id
    on maisons (bien_id);

create table messages
(
    id          bigint unsigned auto_increment
        primary key,
    message     text            not null,
    prendre_rdv tinyint(1)      not null,
    user_id     bigint unsigned not null,
    bien_id     bigint unsigned not null,
    created_at  timestamp       null,
    updated_at  timestamp       null,
    constraint messages_ibfk_1
        foreign key (bien_id) references biens (id)
            on delete cascade,
    constraint messages_ibfk_2
        foreign key (user_id) references users (id)
            on delete cascade
)
    collate = utf8mb4_unicode_ci;

create index bien_id
    on messages (bien_id);

create index user_id
    on messages (user_id);

create table photos
(
    id         bigint unsigned auto_increment
        primary key,
    src_image  varchar(400)    not null,
    bien_id    bigint unsigned not null,
    created_at timestamp       null,
    updated_at timestamp       null,
    constraint photos_ibfk_1
        foreign key (bien_id) references biens (id)
            on delete cascade
)
    collate = utf8mb4_unicode_ci;

create index bien_id
    on photos (bien_id);

create table publications
(
    id                  bigint unsigned auto_increment
        primary key,
    validation          tinyint(1)      not null,
    raison_devalidation varchar(255)    null,
    bien_id             bigint unsigned not null,
    created_at          timestamp       null,
    updated_at          timestamp       null,
    constraint publications_ibfk_1
        foreign key (bien_id) references biens (id)
            on delete cascade
)
    collate = utf8mb4_unicode_ci;

create index bien_id
    on publications (bien_id);

create table studios
(
    id         bigint unsigned auto_increment
        primary key,
    bien_id    bigint unsigned not null,
    etage      int             not null,
    created_at timestamp       null,
    updated_at timestamp       null,
    constraint studios_ibfk_1
        foreign key (bien_id) references biens (id)
            on delete cascade
)
    collate = utf8mb4_unicode_ci;

create index bien_id
    on studios (bien_id);

create table terrains
(
    id         bigint unsigned auto_increment
        primary key,
    bien_id    bigint unsigned not null,
    created_at timestamp       null,
    updated_at timestamp       null,
    constraint terrains_ibfk_1
        foreign key (bien_id) references biens (id)
            on delete cascade
)
    collate = utf8mb4_unicode_ci;

create index bien_id
    on terrains (bien_id);

