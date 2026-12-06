
package com.ragbackend.repository;

import com.ragbackend.model.EmbeddedChunk;
import com.ragbackend.model.RetrievedChunk;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.stream.Collectors;

@Repository
public class DocumentChunkRepository {

    private final JdbcTemplate jdbcTemplate;

    public DocumentChunkRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public void saveAll(
            Long documentId,
            List<EmbeddedChunk> chunks
    ) {

        String sql = """
                INSERT INTO document_chunks
                (document_id, chunk_index, page_number,
                 content, embedding)
                VALUES (?, ?, ?, ?, CAST(? AS vector))
                """;

        jdbcTemplate.batchUpdate(
                sql,
                chunks,
                chunks.size(),
                (ps, chunk) -> {

                    String vector = chunk.embedding()
                            .stream()
                            .map(String::valueOf)
                            .collect(Collectors.joining(
                                    ",", "[", "]"
                            ));

                    ps.setLong(1, documentId);
                    ps.setInt(2, chunk.chunkIndex());
                    ps.setInt(3, chunk.pageNumber());
                    ps.setString(4, chunk.content());
                    ps.setString(5, vector);
                }
        );
    }


    public List<RetrievedChunk> searchSimilarChunks(
            List<Double> queryEmbedding,
            int limit
    ) {
        String vector = queryEmbedding.stream()
                .map(String::valueOf)
                .collect(Collectors.joining(",", "[", "]"));

        String sql = """
            SELECT
                dc.id,
                dc.document_id,
                d.filename,
                dc.chunk_index,
                dc.page_number,
                dc.content,
                dc.embedding <=> CAST(? AS vector) AS distance
            FROM document_chunks dc
            JOIN documents d
                ON dc.document_id = d.id
            ORDER BY dc.embedding <=> CAST(? AS vector)
            LIMIT ?
            """;

        return jdbcTemplate.query(
                sql,
                (rs, rowNum) -> new RetrievedChunk(
                        rs.getLong("id"),
                        rs.getLong("document_id"),
                        rs.getString("filename"),
                        rs.getInt("chunk_index"),
                        rs.getInt("page_number"),
                        rs.getString("content"),
                        rs.getDouble("distance")
                ),
                vector,
                vector,
                limit
        );
    }

}
