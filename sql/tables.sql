-- Create database if it does not exist
CREATE DATABASE IF NOT EXISTS fistcraft;

-- Use the database
USE fistcraft;

-- Create table in the current database (fistcraft)
SELECT table_schema, table_name
FROM information_schema.tables
WHERE table_name ILIKE '%users%';


-- Create the 'users' table in the public schema
CREATE TABLE IF NOT EXISTS public.users (
    userid SERIAL PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    firstname VARCHAR(100),
    lastname VARCHAR(100),
    yearofbirth DATE,
    city VARCHAR(100),
    state VARCHAR(100),
    country VARCHAR(100),
    highestlevelofeducation VARCHAR(150),
    fieldofstudy VARCHAR(150),
    currentoccupation VARCHAR(150),
    industry VARCHAR(150),
    yearsofexperience VARCHAR(50),
    createdat TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


CREATE USER fistcrafttechnologies WITH PASSWORD 'AnjaniFIST@2025';
GRANT ALL PRIVILEGES ON DATABASE fistcraft TO fistcrafttechnologies;


SELECT table_schema, table_name
FROM information_schema.tables
WHERE table_name='users';

GRANT USAGE ON SCHEMA public TO fistcrafttechnologies;

-- Grant privileges on table
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.users TO fistcrafttechnologies;
ALTER ROLE fistcrafttechnologies SET search_path = public;

SELECT schema_name FROM information_schema.schemata;

-- Allow 'fistcrafttechnologies' to access schema
GRANT USAGE ON SCHEMA public TO fistcrafttechnologies;

-- Allow access to the 'users' table
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.users TO fistcrafttechnologies;

-- Make public schema default for this user
ALTER ROLE fistcrafttechnologies SET search_path = public;


SELECT current_user;

SELECT current_database();


{
 "username": "fistcrafttechnologies",
 "password": "aa@bb@cc",
 "engine": "postgres",
 "host": "fistcraft.cluster-cfou4akcazv7.ap-south-1.rds.amazonaws.com",
 "port": 5432,
 "dbname": "fistcraft"
}


{"username":"fistcrafttechnologies","password":"AnjaniFIST@2025","engine":"postgres","host":"fistcraft.cluster-cfou4akcazv7.ap-south-1.rds.amazonaws.com","port":5432,"dbClusterIdentifier":"fistcraft"}







  
  
  SELECT current_database();

GRANT USAGE ON SCHEMA public TO fistcrafttechnologies;
GRANT CREATE ON SCHEMA public TO fistcrafttechnologies;

-- Optional: give full table permissions
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO fistcrafttechnologies;


SELECT tablename,
       grantee.rolname AS user_name,
       has_table_privilege(grantee.rolname, schemaname || '.' || tablename, 'SELECT') AS can_select,
       has_table_privilege(grantee.rolname, schemaname || '.' || tablename, 'INSERT') AS can_insert,
       has_table_privilege(grantee.rolname, schemaname || '.' || tablename, 'UPDATE') AS can_update,
       has_table_privilege(grantee.rolname, schemaname || '.' || tablename, 'DELETE') AS can_delete
FROM pg_tables
CROSS JOIN pg_roles grantee
WHERE schemaname = 'public' AND grantee.rolname = 'fistcrafttechnologies';




SELECT rolname AS user_name,
       nspname AS schema_name,
       has_schema_privilege(rolname, nspname, 'USAGE') AS can_use,
       has_schema_privilege(rolname, nspname, 'CREATE') AS can_create
FROM pg_roles, pg_namespace
WHERE rolname = 'fistcrafttechnologies'
  AND nspname = 'public';

SELECT rolname AS user_name,
       nspname AS schema_name,
       has_schema_privilege(rolname, nspname, 'USAGE') AS can_use,
       has_schema_privilege(rolname, nspname, 'CREATE') AS can_create
FROM pg_roles, pg_namespace
WHERE rolname = 'fistcrafttechnologies'
  AND nspname = 'public';
  
  
  
  
  SELECT table_schema, table_name
FROM information_schema.tables
WHERE table_schema = 'public'
  AND table_name = 'users';
  
