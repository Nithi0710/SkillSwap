/*
  # Skill Exchange Platform Schema

  ## Overview
  This migration creates the database schema for an open-source skill exchange platform
  where users can share skills they offer and request skill exchanges from others.

  ## New Tables
  
  ### `skills`
  Stores all skills that users offer on the platform
  - `id` (uuid, primary key) - Unique identifier for each skill
  - `user_name` (text) - Name of the person offering the skill
  - `skill_title` (text) - Title/name of the skill being offered
  - `description` (text) - Detailed description of the skill
  - `category` (text) - Category of the skill (e.g., Programming, Design, Music)
  - `created_at` (timestamptz) - When the skill was added
  
  ### `skill_requests`
  Stores all skill exchange requests between users
  - `id` (uuid, primary key) - Unique identifier for each request
  - `skill_id` (uuid, foreign key) - Reference to the skill being requested
  - `requester_name` (text) - Name of the person requesting the skill
  - `requester_email` (text) - Contact email of the requester
  - `message` (text) - Message from requester explaining their interest
  - `status` (text) - Current status: 'pending', 'accepted', or 'declined'
  - `created_at` (timestamptz) - When the request was created
  - `updated_at` (timestamptz) - When the request was last updated

  ## Security
  Since this is an open platform without authentication:
  - Enable RLS on all tables
  - Allow public read access to all records
  - Allow public insert access for creating new skills and requests
  - Allow public update access for updating request status
  
  ## Important Notes
  1. This platform is fully open and does not require authentication
  2. All users can view, create, and update records
  3. Data integrity relies on user cooperation and platform moderation
*/

-- Create skills table
CREATE TABLE IF NOT EXISTS skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_name text NOT NULL,
  skill_title text NOT NULL,
  description text NOT NULL,
  category text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create skill_requests table
CREATE TABLE IF NOT EXISTS skill_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  skill_id uuid NOT NULL REFERENCES skills(id) ON DELETE CASCADE,
  requester_name text NOT NULL,
  requester_email text NOT NULL,
  message text NOT NULL,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'declined')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE skill_requests ENABLE ROW LEVEL SECURITY;

-- Create policies for skills table (public access for open platform)
CREATE POLICY "Anyone can view skills"
  ON skills FOR SELECT
  USING (true);

CREATE POLICY "Anyone can add skills"
  ON skills FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update skills"
  ON skills FOR UPDATE
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can delete skills"
  ON skills FOR DELETE
  USING (true);

-- Create policies for skill_requests table (public access for open platform)
CREATE POLICY "Anyone can view skill requests"
  ON skill_requests FOR SELECT
  USING (true);

CREATE POLICY "Anyone can create skill requests"
  ON skill_requests FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update skill requests"
  ON skill_requests FOR UPDATE
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can delete skill requests"
  ON skill_requests FOR DELETE
  USING (true);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS skills_category_idx ON skills(category);
CREATE INDEX IF NOT EXISTS skills_created_at_idx ON skills(created_at DESC);
CREATE INDEX IF NOT EXISTS skill_requests_skill_id_idx ON skill_requests(skill_id);
CREATE INDEX IF NOT EXISTS skill_requests_status_idx ON skill_requests(status);