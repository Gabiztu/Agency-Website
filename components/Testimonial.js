function Testimonial() {
  const Testimonial = document.getElementById("Testimonial");
  const Container = document.createElement("div");
  Container.classList.add("container", "position-relative");
  Container.innerHTML = `
  <div
          class="testimonial-items row row-cols-1 row-cols-lg-2 gx-5 align-items-center position-relative"
        >
          <div class="text-body position-absolute">
            <div class="quote-mark position-absolute">
              <img src="./Images/Quote mark.png" alt="" srcset="" />
            </div>
            <h2 class="title fw-bold">What our clients say</h1>
            <p>Results from teams who shipped with WGENCY.</p>
          </div>
          <div class="col">
            <div class="testimonial-item bg-white rounded item-1">
              <div class="client-logo">
                <img src="./Images/Client-logo-01.svg" alt="" srcset="" />
              </div>
              <div class="content mt-3">
                <div class="feed-personalDetails">
                  <p class="feed">
                    We needed a site fast. WGENCY delivered a clean, flexible
                    design we could ship in days. Editing content is a breeze.
                  </p>
                  <div class="personal-detail d-flex flex-column mt-3">
                    <span class="per-name fw-bold"> Floyd Miles </span>
                    <span class="per-role"> VP, Product </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col mt-4">
            <div class="testimonial-item bg-white rounded">
              <div class="client-logo">
                <img src="./Images/Client-logo-02.svg" alt="" srcset="" />
              </div>
              <div class="content mt-3">
                <div class="feed-personalDetails">
                  <p class="feed">
                    We launched our website in a week using WGENCY’s components.
                    Simple, intuitive, and easy to customize.
                  </p>
                  <div class="personal-detail d-flex flex-column mt-3">
                    <span class="per-name fw-bold">Jane Cooper</span>
                    <span class="per-role">CEO, SaaS Startup</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="testimonial-item bg-white rounded mt-4">
              <div class="client-logo">
                <img src="./Images/Client-logo-03.svg" alt="" srcset="" />
              </div>
              <div class="content mt-3">
                <div class="feed-personalDetails">
                  <p class="feed">
                    WGENCY saved weeks of design work and kept us focused on
                    launch.
                  </p>
                  <div class="personal-detail d-flex flex-column mt-3">
                    <span class="per-name fw-bold">Kristin Watson</span>
                    <span class="per-role">Co‑Founder</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
  `;
  Testimonial.appendChild(Container);
}
Testimonial();
