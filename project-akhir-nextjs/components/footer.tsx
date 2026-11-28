"use client";
import Container from "react-bootstrap/Container";
import { Row, Col } from "react-bootstrap";
import { scrollKeSection } from "@/lib/scroll";
import type { KontenFooter } from "@/lib/konten";

export default function Footer({ data }: { data: KontenFooter }) {
  return (
    <footer className="main-footer">
      <Container>
        <Row className="align-items-center mb-5">
          <Col lg={7} className="text-center text-lg-start mb-4 mb-lg-0">
            <h2 className="footer-giant-title">{data.judulBesar}</h2>
            <p className="footer-copyright mb-0">{data.hakCipta}</p>
          </Col>

          <Col lg={5} className="text-center text-lg-end">
            <div className="mb-4">
              <h5 className="font-mono text-uppercase fw-bold mb-2" style={{ fontSize: "0.75rem", letterSpacing: "0.1em" }}>
                Kunjungi Kami
              </h5>
              <p style={{ color: "#a48c77", fontSize: "0.95rem", maxWidth: "350px", margin: "0 auto" }} className="text-lg-end">
                {data.alamat}
              </p>
            </div>

            <div>
              <h5 className="font-mono text-uppercase fw-bold mb-3" style={{ fontSize: "0.75rem", letterSpacing: "0.1em" }}>
                Ikuti Kami
              </h5>
              <div className="d-flex gap-3 justify-content-center justify-content-lg-end">
                {data.sosial?.map((sosial) => (
                  <a
                    key={sosial.label}
                    href={sosial.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={sosial.label}
                    className="social-icon-btn" 
                  >
                    <i className={sosial.ikon}></i>
                  </a>
                ))}
              </div>
            </div>
          </Col>
        </Row>

        <div 
          className="d-flex flex-column flex-md-row justify-content-between align-items-center pt-4" 
          style={{ borderTop: "1px solid #3a271b" }} // Warna border-dark dari CSS kamu
        >
          <span style={{ color: "#644f3e", fontSize: "0.8rem" }} className="font-mono mb-3 mb-md-0">
            Kelompok 1
          </span>
          <a
            href="#beranda"
            className="back-to-top"
            onClick={(e) => scrollKeSection(e, "#beranda")}
          >
            <span>{data.tombolKembali}</span>
            <span>&uarr;</span>
          </a>
        </div>
      </Container>
    </footer>
  );
}