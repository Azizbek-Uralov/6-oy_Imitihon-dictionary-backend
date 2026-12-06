/*
  Warnings:

  - A unique constraint covering the columns `[dictionary_id,part_of_speech_id,normalized_value]` on the table `words` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "words_dictionary_id_part_of_speech_id_normalized_value_key" ON "words"("dictionary_id", "part_of_speech_id", "normalized_value");
