<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const router = useRouter()
const route = useRoute()

const search = computed({
  get() {
    return route.query.search ?? ''
  },
  set(search) {
    router.replace({ query: { search } })
  }
})
</script>

<template>
  <!-- SECÇÃO PRINCIPAL (HERO / APRESENTAÇÃO) -->
    <section id="apresentacao" class="hero-section">
        <div class="container text-center">
            <p class="lead mt-3 mx-auto" style="max-width: 800px;">
                Para além de ser professor, trabalho para um organismo ligado ao Ministério da Ciência e Educação, como programador e gestor de sistemas, onde tenho a possibilidade de desemvolver as minhas competências técnicas nas seguintes áreas.
            </p>
    
        </div>
    </section>

    <!-- SECÇÃO DE COMPETÊNCIAS (SKILLS) -->
    <section id="competencias" class="py-5">
        <div class="container">
            <h2 class="text-center section-title">Competências Técnicas</h2>
            <div class="row row-cols-1 row-cols-md-2 g-4">
                
                 <!-- Card 1: Programação Web (Front-end e Back-end) -->
                <div class="col">
                    <div class="card shadow-sm h-100 border-primary">
                        <div class="card-body">
                            <h5 class="card-title text-primary"><i class="bi bi-laptop me-2"></i> Programação Web (Front-end e Back-end)</h5>
                            <p class="card-text text-muted small">Domínio de HTML5, CSS (Bootstrap), JavaScript, e frameworks de back-end utilizando PHP.</p>
                            <div class="progress" role="progressbar" aria-label="ProgramacaoWeb" aria-valuenow="95" aria-valuemin="0" aria-valuemax="100">
                                <div class="progress-bar bg-primary" style="width: 95%">95%</div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Card 2: Bases de Dados & SQL -->
                <div class="col">
                    <div class="card shadow-sm h-100 border-info">
                        <div class="card-body">
                            <h5 class="card-title text-info"><i class="bi bi-database-fill-check me-2"></i> Bases de Dados & SQL</h5>
                            <p class="card-text text-muted small">Experiência em MySQL, PostgreSQL, e NoSQL (MongoDB/DocumentDb), incluindo otimização de queries.</p>
                            <div class="progress" role="progressbar" aria-label="BasesDeDados" aria-valuenow="80" aria-valuemin="0" aria-valuemax="100">
                                <div class="progress-bar bg-info" style="width: 80%">80%</div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Card 3: Serviços Serverless -->
                <div class="col">
                    <div class="card shadow-sm h-100 border-success">
                        <div class="card-body">
                            <h5 class="card-title text-success"><i class="bi bi-cloud-fill me-2"></i> Serviços Serverless (AWS Lambda, Azure Functions)</h5>
                            <p class="card-text text-muted small">Desenvolvimento e deployment de funções e APIs sem servidor, focando em escalabilidade e custo-benefício.</p>
                            <div class="progress" role="progressbar" aria-label="Serverless" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100">
                                <div class="progress-bar bg-success" style="width: 60%">60%</div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Card 4: Gestão Servidores em Linux -->
                <div class="col">
                    <div class="card shadow-sm h-100 border-warning">
                        <div class="card-body">
                            <h5 class="card-title text-warning"><i class="bi bi-terminal me-2"></i> Gestão de Servidores em Linux (DevOps Básico)</h5>
                            <p class="card-text text-muted small">Configuração, manutenção e otimização de ambientes de produção baseados em sistemas operacionais Linux.</p>
                            <div class="progress" role="progressbar" aria-label="Linux" aria-valuenow="70" aria-valuemin="0" aria-valuemax="100">
                                <div class="progress-bar bg-warning" style="width: 70%">70%</div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Card 5: Infraestruturas em Cloud (Ocupa meia largura, centralizado) -->
                <div class="col-12 col-md-6 mx-auto">
                    <div class="card shadow-sm h-100 border-danger">
                        <div class="card-body">
                            <h5 class="card-title text-danger"><i class="bi bi-server me-2"></i> Infraestruturas em Cloud (Desenho e Implementação)</h5>
                            <p class="card-text text-muted small">Desenho de arquiteturas escaláveis em plataformas Cloud (AWS, Google Cloud) utilizando IaC (Infrastructure as Code).</p>
                            <div class="progress" role="progressbar" aria-label="CloudInfra" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100">
                                <div class="progress-bar bg-danger" style="width: 60%">60%</div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </section>

    
</template>