import { FaSearch } from "react-icons/fa";
import { FaExternalLinkAlt } from "react-icons/fa";

const page = () => {
  return (
    <>
          <header className="careers-header d-flex flex-column align-items-center justify-content-center text-center">
            <img src="https://workable-application-form.s3.us-east-1.amazonaws.com/advanced/production/67f4be447dd749e303a5a7a3/40eb2fcc-f223-9107-a667-f9bd09e8b1eb" alt="Eightcap" className="company-logo mb-5" />
    
            <h1 className="fw-bold careers-title">CAREERS</h1>
    
        
            <button className="careers-btn">
              View jobs
            </button>
          </header>
    
          <div className="container job-container py-5">
            <h2 className="text-center fw-bold mb-5">Job Openings</h2>
    
            {/* Search Bar */}
            <div className="row justify-content-center mb-4">
              <div className="col-12">
                <div className="input-group">
                  <span className="input-group-text bg-white">
                    <FaSearch className="text-muted" />
                  </span>
                  <input type="text" className="form-control" placeholder="Search jobs..." />
                </div>
              </div>
            </div>
    
            {/* Filter Dropdowns */}
            <div className="row g-3 justify-content-center mb-5">
              <div className="col-md-3 col-6">
                <select className="form-select">
                  <option>Workplace type</option>
                  <option>On-site</option>
                  <option>Hybrid</option>
                  <option>Remote</option>
                </select>
              </div>
              <div className="col-md-3 col-6">
                <select className="form-select">
                  <option>Location</option>
                  <option>Australia</option>
                  <option>Italy</option>
                  <option>Germany</option>
                  <option>UK</option>
                </select>
              </div>
              <div className="col-md-3 col-6">
                <select className="form-select">
                  <option>Department</option>
                  <option>Sales</option>
                  <option>Engineering</option>
                  <option>Marketing</option>
                </select>
              </div>
              <div className="col-md-3 col-6">
                <select className="form-select">
                  <option>Work type</option>
                  <option>Full time</option>
                  <option>Part time</option>
                  <option>Contract</option>
                  <option>Internship</option>
                </select>
              </div>
            </div>
    
            {/* Job Cards */}
            <div className="job-card py-3">
              <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center">
                <div className="col-md-3 mb-2 mb-md-0">
                  <h5 className="job-title">Simulated Trading Risk Manager</h5>
                  <p className="text-muted small mb-1">Posted today</p>
                </div>
                <div className="col-md-6 d-flex flex-column flex-md-row align-items-start align-items-md-center mb-2 mb-md-0">
                  <div className="px-md-3 fw-bold mb-1 mb-md-0">Onsite</div>
                  <div className="job-extra d-flex flex-column flex-md-row gap-2 gap-md-3">
                    <div className="px-md-3 text-muted">Melbourne, Victoria, Australia</div>
                    <div className="px-md-3 text-muted">T&E - Tradesim</div>
                  </div>
                </div>
                <div className="col-md-3 text-md-end">
                  <div className="px-md-3 fw-semibold">Full time</div>
                </div>
              </div>
            </div>
    
            <div className="job-card py-3">
              <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center">
                <div className="col-md-3 mb-2 mb-md-0">
                  <h5 className="job-title">Sales Account Manager</h5>
                  <p className="text-muted small mb-1">Posted 15 days ago</p>
                </div>
                <div className="col-md-6 d-flex flex-column flex-md-row align-items-start align-items-md-center mb-2 mb-md-0">
                  <div className="px-md-3 fw-bold mb-1 mb-md-0">Remote</div>
                  <div className="job-extra d-flex flex-column flex-md-row gap-2 gap-md-3">
                    <div className="px-md-3 text-muted">Rome, Italy</div>
                    <div className="px-md-3 text-muted">Sales - Europe</div>
                  </div>
                </div>
                <div className="col-md-3 text-md-end">
                  <div className="px-md-3 fw-semibold">Full time</div>
                </div>
              </div>
            </div>
    
            <div className="job-card py-3">
              <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center">
                <div className="col-md-3 mb-2 mb-md-0">
                  <h5 className="job-title">Sales Account Manager</h5>
                  <p className="text-muted small mb-1">Posted 15 days ago</p>
                </div>
                <div className="col-md-6 d-flex flex-column flex-md-row align-items-start align-items-md-center mb-2 mb-md-0">
                  <div className="px-md-3 fw-bold mb-1 mb-md-0">Remote</div>
                  <div className="job-extra d-flex flex-column flex-md-row gap-2 gap-md-3">
                    <div className="px-md-3 text-muted">Germany</div>
                    <div className="px-md-3 text-muted">Sales - Europe</div>
                  </div>
                </div>
                <div className="col-md-3 text-md-end">
                  <div className="px-md-3 fw-semibold">Full time</div>
                </div>
              </div>
            </div>
    
            <div className="job-card py-3">
              <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center">
                <div className="col-md-3 mb-2 mb-md-0">
                  <h5 className="job-title">Sales Account Manager</h5>
                  <p className="text-muted small mb-1">Posted 15 days ago</p>
                </div>
                <div className="col-md-6 d-flex flex-column flex-md-row align-items-start align-items-md-center mb-2 mb-md-0">
                  <div className="px-md-3 fw-bold mb-1 mb-md-0">Hybrid</div>
                  <div className="job-extra d-flex flex-column flex-md-row gap-2 gap-md-3">
                    <div className="px-md-3 text-muted">London, England, United Kingdom</div>
                    <div className="px-md-3 text-muted">Sales - Europe</div>
                  </div>
                </div>
                <div className="col-md-3 text-md-end">
                  <div className="px-md-3 fw-semibold">Full time</div>
                </div>
              </div>
            </div>
    
            <div className="job-card py-3">
              <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center">
                <div className="col-md-3 mb-2 mb-md-0">
                  <h5 className="job-title">Sales Account Manager - Bilingual</h5>
                  <p className="text-muted small mb-1">Posted 16 days ago</p>
                </div>
                <div className="col-md-6 d-flex flex-column flex-md-row align-items-start align-items-md-center mb-2 mb-md-0">
                  <div className="px-md-3 fw-bold mb-1 mb-md-0">Hybrid</div>
                  <div className="job-extra d-flex flex-column flex-md-row gap-2 gap-md-3">
                    <div className="px-md-3 text-muted">London, England, United Kingdom</div>
                    <div className="px-md-3 text-muted">Sales - LATAM</div>
                  </div>
                </div>
                <div className="col-md-3 text-md-end">
                  <div className="px-md-3 fw-semibold">Full time</div>
                </div>
              </div>
            </div>
    
            <div className="job-card py-3">
              <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center">
                <div className="col-md-3 mb-2 mb-md-0">
                  <h5 className="job-title">Customer Support Representative</h5>
                  <p className="text-muted small mb-1">Posted 26 days ago</p>
                </div>
                <div className="col-md-6 d-flex flex-column flex-md-row align-items-start align-items-md-center mb-2 mb-md-0">
                  <div className="px-md-3 fw-bold mb-1 mb-md-0">Onsite</div>
                  <div className="job-extra d-flex flex-column flex-md-row gap-2 gap-md-3">
                    <div className="px-md-3 text-muted">London, England, United Kingdom</div>
                    <div className="px-md-3 text-muted">Sales - LATAM</div>
                  </div>
                </div>
                <div className="col-md-3 text-md-end">
                  <div className="px-md-3 fw-semibold">Full time</div>
                </div>
              </div>
            </div>
    
            <div className="job-card py-3">
              <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center">
                <div className="col-md-3 mb-2 mb-md-0">
                  <h5 className="job-title">Account Manager</h5>
                  <p className="text-muted small mb-1">Posted 27 days ago</p>
                </div>
                <div className="col-md-6 d-flex flex-column flex-md-row align-items-start align-items-md-center mb-2 mb-md-0">
                  <div className="px-md-3 fw-bold mb-1 mb-md-0">Onsite</div>
                  <div className="job-extra d-flex flex-column flex-md-row gap-2 gap-md-3">
                    <div className="px-md-3 text-muted">Melbourne, Victoria, Australia</div>
                    <div className="px-md-3 text-muted">Sales - APAC</div>
                  </div>
                </div>
                <div className="col-md-3 text-md-end">
                  <div className="px-md-3 fw-semibold">Full time</div>
                </div>
              </div>
            </div>
    
            <div className="job-card py-3">
              <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center">
                <div className="col-md-3 mb-2 mb-md-0">
                  <h5 className="job-title">Premium Client Manager</h5>
                  <p className="text-muted small mb-1">Posted 27 days ago</p>
                </div>
                <div className="col-md-6 d-flex flex-column flex-md-row align-items-start align-items-md-center mb-2 mb-md-0">
                  <div className="px-md-3 fw-bold mb-1 mb-md-0">Onsite</div>
                  <div className="job-extra d-flex flex-column flex-md-row gap-2 gap-md-3">
                    <div className="px-md-3 text-muted">Melbourne, Victoria, Australia</div>
                    <div className="px-md-3 text-muted">Sales - APAC</div>
                  </div>
                </div>
                <div className="col-md-3 text-md-end">
                  <div className="px-md-3 fw-semibold">Full time</div>
                </div>
              </div>
            </div>
    
            <div className="job-card py-3">
              <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center">
                <div className="col-md-3 mb-2 mb-md-0">
                  <h5 className="job-title">Customer Service Representative - Bilingual Mandarin</h5>
                  <p className="text-muted small mb-1">Posted about 1 month ago</p>
                </div>
                <div className="col-md-6 d-flex flex-column flex-md-row align-items-start align-items-md-center mb-2 mb-md-0">
                  <div className="px-md-3 fw-bold mb-1 mb-md-0">Onsite</div>
                  <div className="job-extra d-flex flex-column flex-md-row gap-2 gap-md-3">
                    <div className="px-md-3 text-muted">Melbourne, Victoria, Australia</div>
                    <div className="px-md-3 text-muted">CN Desk</div>
                  </div>
                </div>
                <div className="col-md-3 text-md-end">
                  <div className="px-md-3 fw-semibold">Full time</div>
                </div>
              </div>
            </div>
          </div>
    
          <footer className="footer py-4 mt-5 bg-light">
            <div className="container text-center">
              {/* Top Links */}
              <div className="mb-4">
                <a href="link" className="footer-link me-3">
                  View website
                </a>
                <a href="link" className="footer-link">
                  Help <FaExternalLinkAlt />
                </a>
              </div>
            </div>
    
            <hr className="m-0 w-100" />
    
            <div className="container text-center mt-3">
              <div className="d-flex flex-wrap justify-content-center align-items-center text-muted gap-2">
                <span className="me-2">Powered</span>
                <a href="link" className="footer-link me-2">Workable</a>
                <a href="link" className="footer-link me-2">Cookie settings</a>
                <a href="link" className="footer-link">Accessibility <FaExternalLinkAlt /></a>
              </div>
            </div>
          </footer>
    
        </>
  )
}

export default page
