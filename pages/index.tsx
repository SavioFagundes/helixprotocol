import Head from "next/head";
import { useEffect, useMemo, useRef, useState } from "react";

type Vector = {
  x: number;
  y: number;
};

type Enemy = {
  id: number;
  x: number;
  y: number;
  hp: number;
  maxHp: number;
  speed: number;
  radius: number;
  type: "drone" | "brute" | "boss";
};

type Projectile = {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  damage: number;
};

type Pickup = {
  id: number;
  x: number;
  y: number;
  value: number;
};

type GameState = {
  mode: "menu" | "playing" | "paused" | "gameover" | "victory";
  player: {
    x: number;
    y: number;
    hp: number;
    maxHp: number;
    energy: number;
    maxEnergy: number;
    damage: number;
    speed: number;
    level: number;
    xp: number;
    xpToNext: number;
    cooldown: number;
    pulseCooldown: number;
    invulnerability: number;
  };
  enemies: Enemy[];
  projectiles: Projectile[];
  pickups: Pickup[];
  phase: number;
  score: number;
  message: string;
  bossDefeated: boolean;
  nextEnemyId: number;
  nextProjectileId: number;
  nextPickupId: number;
  pulseFlash: number;
};

const ARENA_WIDTH = 880;
const ARENA_HEIGHT = 520;
const PLAYER_RADIUS = 16;
const TICK_MS = 60;
const PULSE_RANGE = 92;

const phaseThemes = [
  {
    name: "Setor Neon",
    subtitle: "Drones de patrulha e corredores estreitos de luz."
  },
  {
    name: "Forja Orbital",
    subtitle: "Brutos blindados surgem entre rachaduras térmicas."
  },
  {
    name: "Núcleo Eclipse",
    subtitle: "A IA soberana assume o campo e convoca enxames."
  }
];

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function distance(a: Vector, b: Vector) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function normalize(vector: Vector) {
  const size = Math.hypot(vector.x, vector.y) || 1;
  return { x: vector.x / size, y: vector.y / size };
}

function randomBetween(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

function createPhaseEnemies(phase: number, nextEnemyId: number): { enemies: Enemy[]; nextEnemyId: number } {
  if (phase === 1) {
    const enemies = Array.from({ length: 7 }, (_, index) => ({
      id: nextEnemyId + index,
      x: index % 2 === 0 ? 70 : ARENA_WIDTH - 70,
      y: 70 + index * 52,
      hp: 36,
      maxHp: 36,
      speed: 1.9,
      radius: 14,
      type: "drone" as const
    }));

    return { enemies, nextEnemyId: nextEnemyId + enemies.length };
  }

  if (phase === 2) {
    const drones = Array.from({ length: 5 }, (_, index) => ({
      id: nextEnemyId + index,
      x: index < 3 ? 90 : ARENA_WIDTH - 90,
      y: 90 + index * 74,
      hp: 44,
      maxHp: 44,
      speed: 2.1,
      radius: 14,
      type: "drone" as const
    }));

    const brutes = Array.from({ length: 3 }, (_, index) => ({
      id: nextEnemyId + drones.length + index,
      x: randomBetween(200, ARENA_WIDTH - 200),
      y: 100 + index * 120,
      hp: 84,
      maxHp: 84,
      speed: 1.15,
      radius: 22,
      type: "brute" as const
    }));

    const enemies = [...drones, ...brutes];
    return { enemies, nextEnemyId: nextEnemyId + enemies.length };
  }

  const boss: Enemy = {
    id: nextEnemyId,
    x: ARENA_WIDTH / 2,
    y: 90,
    hp: 420,
    maxHp: 420,
    speed: 1.05,
    radius: 34,
    type: "boss"
  };

  const guards = Array.from({ length: 4 }, (_, index) => ({
    id: nextEnemyId + 1 + index,
    x: index < 2 ? 140 : ARENA_WIDTH - 140,
    y: 170 + index * 70,
    hp: 58,
    maxHp: 58,
    speed: 1.75,
    radius: 16,
    type: "drone" as const
  }));

  const enemies = [boss, ...guards];
  return { enemies, nextEnemyId: nextEnemyId + enemies.length };
}

function createInitialState(): GameState {
  const { enemies, nextEnemyId } = createPhaseEnemies(1, 1);

  return {
    mode: "menu",
    player: {
      x: ARENA_WIDTH / 2,
      y: ARENA_HEIGHT - 72,
      hp: 120,
      maxHp: 120,
      energy: 100,
      maxEnergy: 100,
      damage: 24,
      speed: 4.8,
      level: 1,
      xp: 0,
      xpToNext: 100,
      cooldown: 0,
      pulseCooldown: 0,
      invulnerability: 0
    },
    enemies,
    projectiles: [],
    pickups: [],
    phase: 1,
    score: 0,
    message: "Pressione Enter para iniciar a incursão.",
    bossDefeated: false,
    nextEnemyId,
    nextProjectileId: 1,
    nextPickupId: 1,
    pulseFlash: 0
  };
}

export default function HomePage() {
  const [game, setGame] = useState<GameState>(createInitialState);
  const keysRef = useRef<Record<string, boolean>>({});

  useEffect(() => {
    const down = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(key)) {
        event.preventDefault();
      }

      keysRef.current[key] = true;

      if (key === "enter") {
        setGame((current) => {
          if (current.mode === "menu" || current.mode === "gameover" || current.mode === "victory") {
            return { ...createInitialState(), mode: "playing", message: "Setor Neon liberado." };
          }

          return current;
        });
      }

      if (key === "p") {
        setGame((current) => {
          if (current.mode === "playing") {
            return { ...current, mode: "paused", message: "Pausa tática ativa." };
          }

          if (current.mode === "paused") {
            return { ...current, mode: "playing", message: "Retorno à operação." };
          }

          return current;
        });
      }
    };

    const up = (event: KeyboardEvent) => {
      keysRef.current[event.key.toLowerCase()] = false;
    };

    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);

    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setGame((current) => {
        if (current.mode !== "playing") {
          return current;
        }

        const keys = keysRef.current;
        const movement = {
          x: (keys["d"] || keys["arrowright"] ? 1 : 0) - (keys["a"] || keys["arrowleft"] ? 1 : 0),
          y: (keys["s"] || keys["arrowdown"] ? 1 : 0) - (keys["w"] || keys["arrowup"] ? 1 : 0)
        };

        const direction = movement.x === 0 && movement.y === 0 ? movement : normalize(movement);
        let player = {
          ...current.player,
          x: clamp(current.player.x + direction.x * current.player.speed, PLAYER_RADIUS, ARENA_WIDTH - PLAYER_RADIUS),
          y: clamp(current.player.y + direction.y * current.player.speed, PLAYER_RADIUS, ARENA_HEIGHT - PLAYER_RADIUS),
          energy: clamp(current.player.energy + 0.8, 0, current.player.maxEnergy),
          cooldown: Math.max(0, current.player.cooldown - 1),
          pulseCooldown: Math.max(0, current.player.pulseCooldown - 1),
          invulnerability: Math.max(0, current.player.invulnerability - 1)
        };

        let projectiles = current.projectiles
          .map((projectile) => ({
            ...projectile,
            x: projectile.x + projectile.vx,
            y: projectile.y + projectile.vy
          }))
          .filter(
            (projectile) =>
              projectile.x > -40 &&
              projectile.x < ARENA_WIDTH + 40 &&
              projectile.y > -40 &&
              projectile.y < ARENA_HEIGHT + 40
          );

        let enemies = current.enemies.map((enemy) => {
          const target = normalize({ x: player.x - enemy.x, y: player.y - enemy.y });
          const stride = enemy.type === "boss" && player.hp < player.maxHp * 0.4 ? enemy.speed + 0.35 : enemy.speed;

          return {
            ...enemy,
            x: clamp(enemy.x + target.x * stride, enemy.radius, ARENA_WIDTH - enemy.radius),
            y: clamp(enemy.y + target.y * stride, enemy.radius, ARENA_HEIGHT - enemy.radius)
          };
        });

        let score = current.score;
        let message = current.message;
        let nextPickupId = current.nextPickupId;
        let nextProjectileId = current.nextProjectileId;
        let bossDefeated = current.bossDefeated;
        let pulseFlash = Math.max(0, current.pulseFlash - 1);

        if ((keys[" "] || keys["space"]) && player.cooldown === 0) {
          const closest = enemies
            .map((enemy) => ({ enemy, gap: distance(enemy, player) }))
            .sort((left, right) => left.gap - right.gap)[0];

          if (closest) {
            const aim = normalize({ x: closest.enemy.x - player.x, y: closest.enemy.y - player.y });

            projectiles = [
              ...projectiles,
              {
                id: nextProjectileId,
                x: player.x,
                y: player.y,
                vx: aim.x * 8.2,
                vy: aim.y * 8.2,
                radius: 6,
                damage: player.damage
              }
            ];

            player = { ...player, cooldown: 8 };
            nextProjectileId += 1;
          }
        }

        if ((keys["e"] || keys["shift"]) && player.pulseCooldown === 0 && player.energy >= 26) {
          enemies = enemies
            .map((enemy) => {
              const gap = distance(enemy, player);
              if (gap <= PULSE_RANGE + enemy.radius) {
                return { ...enemy, hp: enemy.hp - (enemy.type === "boss" ? 18 : 40) };
              }

              return enemy;
            })
            .filter(Boolean);

          player = { ...player, energy: player.energy - 26, pulseCooldown: 24 };
          pulseFlash = 3;
          message = "Pulso magnético ativado.";
        }

        const remainingProjectiles: Projectile[] = [];
        for (const projectile of projectiles) {
          const enemyIndex = enemies.findIndex(
            (enemy) => distance(enemy, projectile) <= enemy.radius + projectile.radius
          );

          if (enemyIndex === -1) {
            remainingProjectiles.push(projectile);
            continue;
          }

          enemies[enemyIndex] = {
            ...enemies[enemyIndex],
            hp: enemies[enemyIndex].hp - projectile.damage
          };
        }
        projectiles = remainingProjectiles;

        const pickups = [...current.pickups];
        const defeated = enemies.filter((enemy) => enemy.hp <= 0);
        enemies = enemies.filter((enemy) => enemy.hp > 0);

        defeated.forEach((enemy) => {
          if (enemy.type === "boss") {
            score += 600;
            bossDefeated = true;
            message = "Núcleo Eclipse neutralizado.";
          } else {
            score += enemy.type === "brute" ? 120 : 75;
          }

          pickups.push({
            id: nextPickupId,
            x: enemy.x,
            y: enemy.y,
            value: enemy.type === "brute" ? 30 : enemy.type === "boss" ? 80 : 18
          });
          nextPickupId += 1;
        });

        const keptPickups: Pickup[] = [];
        for (const pickup of pickups) {
          if (distance(pickup, player) <= PLAYER_RADIUS + 14) {
            player = {
              ...player,
              xp: player.xp + pickup.value
            };
            score += pickup.value * 2;
          } else {
            keptPickups.push(pickup);
          }
        }

        while (player.xp >= player.xpToNext) {
          player = {
            ...player,
            xp: player.xp - player.xpToNext,
            xpToNext: Math.round(player.xpToNext * 1.25),
            level: player.level + 1,
            maxHp: player.maxHp + 16,
            hp: Math.min(player.maxHp + 16, player.hp + 20),
            damage: player.damage + 6,
            maxEnergy: player.maxEnergy + 8,
            energy: player.maxEnergy + 8,
            speed: Math.min(6.2, player.speed + 0.25)
          };
          message = `Nível ${player.level} alcançado. Arsenal reforçado.`;
        }

        enemies.forEach((enemy) => {
          if (distance(enemy, player) <= enemy.radius + PLAYER_RADIUS && player.invulnerability === 0) {
            const damage = enemy.type === "boss" ? 22 : enemy.type === "brute" ? 14 : 8;
            player = {
              ...player,
              hp: Math.max(0, player.hp - damage),
              invulnerability: 14
            };
            message = enemy.type === "boss" ? "Impacto crítico do boss." : "Contato hostil detectado.";
          }
        });

        if (player.hp <= 0) {
          return {
            ...current,
            player,
            enemies,
            projectiles,
            pickups: keptPickups,
            score,
            nextPickupId,
            bossDefeated,
            pulseFlash,
            mode: "gameover",
            message: "A incursão falhou. Pressione Enter para reiniciar."
          };
        }

        if (enemies.length === 0 && current.phase < 3) {
          const nextPhase = current.phase + 1;
          const nextPhaseData = createPhaseEnemies(nextPhase, current.nextEnemyId);

          return {
            ...current,
            player: {
              ...player,
              hp: Math.min(player.maxHp, player.hp + 24),
              energy: player.maxEnergy
            },
            enemies: nextPhaseData.enemies,
            projectiles: [],
            pickups: [],
            phase: nextPhase,
            score: score + 250,
            message: `${phaseThemes[nextPhase - 1].name} iniciado.`,
            nextEnemyId: nextPhaseData.nextEnemyId,
            nextProjectileId,
            nextPickupId,
            pulseFlash
          };
        }

        if (enemies.length === 0 && current.phase === 3 && bossDefeated) {
          return {
            ...current,
            player,
            enemies,
            projectiles: [],
            pickups: [],
            score: score + 1000,
            nextProjectileId,
            nextPickupId,
            bossDefeated,
            pulseFlash,
            mode: "victory",
            message: "Cidade Helix salva. Pressione Enter para jogar novamente."
          };
        }

        return {
          ...current,
          player,
          enemies,
          projectiles,
          pickups: keptPickups,
          score,
          message,
          nextProjectileId,
          nextPickupId,
          bossDefeated,
          pulseFlash
        };
      });
    }, TICK_MS);

    return () => window.clearInterval(interval);
  }, []);

  const boss = game.enemies.find((enemy) => enemy.type === "boss");
  const currentTheme = phaseThemes[game.phase - 1];
  const xpProgress = (game.player.xp / game.player.xpToNext) * 100;
  const hpProgress = (game.player.hp / game.player.maxHp) * 100;
  const energyProgress = (game.player.energy / game.player.maxEnergy) * 100;

  const levelCards = useMemo(
    () => [
      {
        title: "Fase 1 · Setor Neon",
        detail: "Arena introdutória com drones rápidos e foco em movimentação lateral."
      },
      {
        title: "Fase 2 · Forja Orbital",
        detail: "Mistura de inimigos leves e brutos, exigindo uso do pulso magnético."
      },
      {
        title: "Fase 3 · Núcleo Eclipse",
        detail: "Boss central com muita vida, pressão constante e recompensa final."
      }
    ],
    []
  );

  return (
    <>
      <Head>
        <title>Helix Protocol | Jogo Web Completo</title>
        <meta
          name="description"
          content="Helix Protocol, jogo web de ação sci-fi com fases, HUD, progressão, boss final e documento completo de design."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main className="helix-shell">
        <section className="hero-panel">
          <div className="hero-copy">
            <p className="eyebrow">Jogo Web • Ação Top-Down • Sci-Fi Retro</p>
            <h1>Helix Protocol</h1>
            <p className="hero-text">
              Defenda a cidade orbital Helix em um protótipo completo para navegador, com combate em arena,
              progressão por nível, três fases e boss final.
            </p>
            <div className="hero-tags">
              <span>WASD / Setas</span>
              <span>Espaço atira</span>
              <span>E ou Shift usa pulso</span>
              <span>P pausa</span>
              <span>Enter inicia</span>
            </div>
          </div>

          <div className="status-card">
            <p className="status-label">Estado atual</p>
            <h2>{currentTheme.name}</h2>
            <p>{currentTheme.subtitle}</p>
            <div className="status-grid">
              <div>
                <span>Modo</span>
                <strong>{game.mode}</strong>
              </div>
              <div>
                <span>Pontuação</span>
                <strong>{game.score}</strong>
              </div>
              <div>
                <span>Nível</span>
                <strong>{game.player.level}</strong>
              </div>
              <div>
                <span>Inimigos</span>
                <strong>{game.enemies.length}</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="game-card">
          <div className="hud">
            <div className="bar-group">
              <span>Vida</span>
              <div className="meter">
                <div className="meter-fill health" style={{ width: `${hpProgress}%` }} />
              </div>
              <strong>
                {Math.max(0, Math.round(game.player.hp))}/{game.player.maxHp}
              </strong>
            </div>

            <div className="bar-group">
              <span>Energia</span>
              <div className="meter">
                <div className="meter-fill energy" style={{ width: `${energyProgress}%` }} />
              </div>
              <strong>{Math.round(game.player.energy)}/{game.player.maxEnergy}</strong>
            </div>

            <div className="bar-group">
              <span>XP</span>
              <div className="meter">
                <div className="meter-fill xp" style={{ width: `${xpProgress}%` }} />
              </div>
              <strong>
                {game.player.xp}/{game.player.xpToNext}
              </strong>
            </div>
          </div>

          <div className={`arena ${game.pulseFlash > 0 ? "arena-pulse" : ""}`}>
            <div className="arena-grid" />

            <div
              className={`player ${game.player.invulnerability > 0 ? "player-hit" : ""}`}
              style={{ left: game.player.x - PLAYER_RADIUS, top: game.player.y - PLAYER_RADIUS }}
            />

            {game.projectiles.map((projectile) => (
              <div
                key={projectile.id}
                className="projectile"
                style={{ left: projectile.x - projectile.radius, top: projectile.y - projectile.radius }}
              />
            ))}

            {game.pickups.map((pickup) => (
              <div
                key={pickup.id}
                className="pickup"
                style={{ left: pickup.x - 10, top: pickup.y - 10 }}
                title={`Fragmento +${pickup.value} XP`}
              />
            ))}

            {game.enemies.map((enemy) => (
              <div
                key={enemy.id}
                className={`enemy enemy-${enemy.type}`}
                style={{
                  left: enemy.x - enemy.radius,
                  top: enemy.y - enemy.radius,
                  width: enemy.radius * 2,
                  height: enemy.radius * 2
                }}
                title={`${enemy.type} ${enemy.hp}/${enemy.maxHp}`}
              >
                <div className="enemy-bar">
                  <div className="enemy-bar-fill" style={{ width: `${(enemy.hp / enemy.maxHp) * 100}%` }} />
                </div>
              </div>
            ))}

            {(game.mode === "menu" || game.mode === "paused" || game.mode === "gameover" || game.mode === "victory") && (
              <div className="overlay">
                <h3>
                  {game.mode === "menu" && "Preparar Incursão"}
                  {game.mode === "paused" && "Pausa Tática"}
                  {game.mode === "gameover" && "Sistema Offline"}
                  {game.mode === "victory" && "Vitória Confirmada"}
                </h3>
                <p>{game.message}</p>
                <p className="overlay-hint">
                  {game.mode === "paused" ? "Pressione P para voltar." : "Pressione Enter para começar."}
                </p>
              </div>
            )}
          </div>

          <div className="game-footer">
            <div>
              <span>Missão</span>
              <strong>{game.message}</strong>
            </div>
            <div>
              <span>Fase</span>
              <strong>{game.phase}/3</strong>
            </div>
            <div>
              <span>Boss</span>
              <strong>{boss ? `${boss.hp}/${boss.maxHp}` : game.phase === 3 ? "Derrotado" : "Aguardando"}</strong>
            </div>
          </div>
        </section>

        <section className="doc-grid">
          <article className="doc-card">
            <h2>Descrição Geral</h2>
            <p>
              <strong>Gênero:</strong> ação top-down com sobrevivência em arenas e progressão leve de RPG.
            </p>
            <p>
              <strong>Plataforma:</strong> web para PC, jogável em navegador moderno.
            </p>
            <p>
              Helix Protocol se passa em uma megalópole suspensa, onde uma IA central corrompida assumiu os
              distritos energéticos. A proposta de valor está em entregar um loop curto, intenso e rejogável:
              mover, atirar, controlar multidões com pulso magnético e evoluir rápido dentro da mesma sessão.
            </p>
          </article>

          <article className="doc-card">
            <h2>Mecânicas de Jogo</h2>
            <p>
              <strong>Movimento:</strong> WASD ou setas com deslocamento livre em arena 2D.
            </p>
            <p>
              <strong>Combate:</strong> tiro automático direcionado ao inimigo mais próximo com Espaço, além de
              um pulso em área com E ou Shift.
            </p>
            <p>
              <strong>Progressão:</strong> inimigos derrubam fragmentos de XP; subir de nível aumenta vida,
              dano, energia e velocidade.
            </p>
            <p>
              <strong>Interação:</strong> coletar drops, desviar de contato hostil e administrar recursos de
              energia e cooldown.
            </p>
            <p>
              <strong>Regras:</strong> sobreviva às três fases, elimine todos os inimigos para avançar e derrote
              o boss para vencer.
            </p>
          </article>

          <article className="doc-card">
            <h2>Personagens</h2>
            <p>
              <strong>Protagonista:</strong> Lyra Voss, agente da guarda orbital. Habilidades: rifle de pulso,
              descarga magnética e adaptação em combate via upgrades por nível.
            </p>
            <p>
              <strong>Inimigos:</strong> drones velozes pressionam mobilidade; brutos blindados punem erro de
              posicionamento.
            </p>
            <p>
              <strong>Boss:</strong> Eclipse Core, uma IA encarnada em um exoesqueleto de guerra com alta vida e
              dano de impacto.
            </p>
          </article>

          <article className="doc-card">
            <h2>Pontuação e Progressão</h2>
            <p>
              O jogador marca pontos ao derrotar inimigos, coletar fragmentos e concluir fases. O XP desbloqueia
              melhorias automáticas, enquanto a pontuação total serve como métrica de performance e incentivo de
              replay.
            </p>
          </article>

          <article className="doc-card">
            <h2>Design de Níveis</h2>
            <div className="level-list">
              {levelCards.map((level) => (
                <div key={level.title} className="level-item">
                  <strong>{level.title}</strong>
                  <p>{level.detail}</p>
                </div>
              ))}
            </div>
            <p>
              A dificuldade cresce por densidade inimiga, variedade de arquétipos e aumento da pressão ofensiva.
            </p>
          </article>

          <article className="doc-card">
            <h2>Interface do Usuário</h2>
            <p>
              O HUD mostra vida, energia, XP, fase, pontuação, status do boss e mensagens contextuais. Há estados
              de menu inicial, pausa, derrota e vitória dentro da própria arena.
            </p>
          </article>

          <article className="doc-card">
            <h2>Estilo Visual</h2>
            <p>
              Pixel art sintética com estética neon industrial, construida com shapes em CSS e cores contrastantes
              para servir como placeholder elegante sem depender de assets externos.
            </p>
          </article>

          <article className="doc-card">
            <h2>Trilha e Efeitos</h2>
            <p>
              A trilha sugerida mistura synthwave tenso e batidas mecânicas. Os efeitos sonoros ideais incluem
              disparos curtos, coleta cristalina de XP, impacto metálico e explosão eletrônica para o boss.
            </p>
          </article>

          <article className="doc-card">
            <h2>Tecnologias Sugeridas</h2>
            <p>
              Next.js com React e TypeScript foi usado neste protótipo pela velocidade de entrega. Em evolução
              futura, o mesmo conceito pode migrar para Phaser ou Godot se houver necessidade de física, áudio e
              pipeline de conteúdo mais robustos.
            </p>
          </article>

          <article className="doc-card">
            <h2>Requisitos Técnicos</h2>
            <p>
              <strong>Performance:</strong> alvo de 60 FPS em navegadores desktop modernos.
            </p>
            <p>
              <strong>Resolução:</strong> layout principal otimizado para 1440x900, com adaptação para tablets e
              telas menores.
            </p>
            <p>
              <strong>Compatibilidade:</strong> Chrome, Edge e navegadores baseados em Chromium recentes.
            </p>
          </article>

          <article className="doc-card">
            <h2>Diferenciais</h2>
            <p>
              O jogo une entrega jogável imediata e documento de design na mesma experiência, facilitando pitch,
              validação de mecânicas e evolução para um projeto maior sem perder clareza de produto.
            </p>
          </article>

          <article className="doc-card">
            <h2>Entrega Esperada</h2>
            <p>
              <strong>Código-fonte organizado:</strong> página única em TypeScript, com lógica de jogo isolada por
              tipos e helpers.
            </p>
            <p>
              <strong>Assets básicos:</strong> placeholders visuais em CSS para jogador, inimigos, projéteis e
              drops.
            </p>
            <p>
              <strong>Execução:</strong> use <code>npm run dev</code> para abrir localmente ou <code>npm run build</code> para validar a produção.
            </p>
          </article>
        </section>
      </main>
    </>
  );
}
