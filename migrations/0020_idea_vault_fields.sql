-- คลังไอเดีย: ช่องรายละเอียดเพิ่ม (สาระสำคัญ / ใช้เป็น / ใช้ตรงไหน / ประเภทที่มา / สถานะ)
-- เพิ่มคอลัมน์อย่างเดียว nullable — แถวเดิมไม่ถูกแตะ (fields = NULL = ยังไม่กรอก)
-- รัน: npm run db:sql migrations/0020_idea_vault_fields.sql
ALTER TABLE idea_vault ADD COLUMN IF NOT EXISTS fields jsonb;
