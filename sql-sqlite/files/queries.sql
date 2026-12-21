-- List all users with their note counts
SELECT
  u.id,
  u.name,
  COUNT(n.id) AS note_count
FROM users u
LEFT JOIN notes n ON n.user_id = u.id
GROUP BY u.id, u.name
ORDER BY note_count DESC;
