<script setup>
        

</script>

<template>

<!-- Footer -->
        <footer class="footer mt-auto">
        <div class="container">
        <div class="row align-items-center gy-4">
        <div class="col-md-4 text-center text-md-start">
        <span class="navbar-brand d-block mb-1">{DVlog}</span>
        <p class="small text-muted mb-0">
                                © 2026 Blog. Deep thoughts, beautifully articulated.
                            </p>
        </div>
        <div class="col-md-4">
        <div class="d-flex justify-content-center gap-4">
        <a class="small text-decoration-none text-muted" href="#">About</a>
        <a class="small text-decoration-none text-muted" href="#">Privacy Policy</a>
        <a class="small text-decoration-none text-muted" href="#">Terms</a>
        </div>
        </div>
        <div class="col-md-4 text-center text-md-end">
        <div class="d-flex justify-content-center justify-content-md-end gap-3">
        <a class="social-link" href="#">
        <svg class="bi" fill="currentColor" height="20" viewbox="0 0 24 24" width="20"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"></path></svg>
        </a>
        <a class="social-link" href="#">
        <svg class="bi" fill="currentColor" height="20" viewbox="0 0 24 24" width="20"><path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm-2 16h-2v-6h2v6zm-1-6.891c-.607 0-1.1-.493-1.1-1.1s.493-1.1 1.1-1.1 1.1.493 1.1 1.1-.493 1.1-1.1 1.1zm9 6.891h-2v-3.868c0-1.171-.818-1.532-1.307-1.532-.489 0-.963.361-.963 1.532v3.868h-2v-6h1.581v.834c.39-.59 1.051-.834 1.738-.834 1.337 0 2.951.896 2.951 3.252v2.748z"></path></svg>
        </a>
        </div>
        </div>
        </div>
        </div>
        </footer>

</template>

<style scoped>
 .footer {
            background-color: var(--surface-container);
            border-top: 1px solid var(--outline-variant);
            padding: 3rem 0;
        }

        .social-link {
            color: var(--bs-secondary);
            transition: color 0.2s;
        }

        .social-link:hover {
            color: var(--bs-primary);
        }

        .line-clamp-3 {
            display: -webkit-box;
            -webkit-line-clamp: 3;
            -webkit-box-orient: vertical;
            overflow: hidden;
        }


</style>