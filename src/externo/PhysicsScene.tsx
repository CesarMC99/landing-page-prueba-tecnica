import { useEffect, useRef } from "react";
import Matter from "matter-js";

const labels = [
  "No Strategy",
  "No Ideas",
  "Poor Analytics",
  "Enganging Contents",
  "Customer acquisition",
];

export default function PhysicsBoxes() {
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sceneRef.current) return;

    const width = sceneRef.current.offsetWidth || 400;
    const height = sceneRef.current.offsetHeight || 400;

    const {
      Engine,
      Render,
      Runner,
      World,
      Bodies,
      Mouse,
      MouseConstraint,
      Events,
    } = Matter;

    const engine = Engine.create();
    const world = engine.world;

    // Crear un canvas temporal para medir el texto
    const tempCanvas = document.createElement("canvas");
    const tempCtx = tempCanvas.getContext("2d")!;
    tempCtx.font = "24px Arial";
    const paddingX = 32;
    const paddingY = 18;

    const boxes = labels.map((label, i) => {
      const textWidth = tempCtx.measureText(label).width;
      const boxW = textWidth + paddingX * 2;
      const boxH = 16 + paddingY * 2;
      const posX = ((i + 1) * width) / (labels.length + 2);
      // Crear el cuerpo
      const body = Bodies.rectangle(posX, 20, boxW, boxH, {
        restitution: 0.4,
        render: { fillStyle: "transparent" },
        label,
      }) as Matter.Body & { customW?: number; customH?: number };
      // Asignar propiedades personalizadas
      body.customW = boxW;
      body.customH = boxH;
      return body;
    });

    const render = Render.create({
      element: sceneRef.current,
      engine,
      options: {
        width,
        height,
        background: "#fafafa",
        wireframes: false,
      },
    });

    // paredes
    World.add(world, [
      Bodies.rectangle(width / 2, 0, width, 20, { isStatic: true }),
      Bodies.rectangle(width / 2, height, width, 20, { isStatic: true }),
      Bodies.rectangle(0, height / 2, 20, height, { isStatic: true }),
      Bodies.rectangle(width, height / 2, 20, height, { isStatic: true }),
    ]);

    World.add(world, boxes);

    // mouse drag
    const mouse = Mouse.create(render.canvas);
    const mouseConstraint = MouseConstraint.create(engine, {
      mouse,
      constraint: {
        stiffness: 0.2,
        render: { visible: false },
      },
    });
    World.add(world, mouseConstraint);
    render.mouse = mouse;

    // Liberar caja al salir el mouse del contenedor
    const handleMouseLeave = () => {
      mouseConstraint.body; // Usa undefined en vez de null
    };
    sceneRef.current.addEventListener("mouseleave", handleMouseLeave);

    const colors = ["#3498db", "#e67e22", "#e74c3c", "#16a085", "#9b59b6"];
    // dibujar cajas con esquinas redondeadas y texto
    Events.on(render, "afterRender", () => {
      const ctx = render.context;
      ctx.clearRect(0, 0, render.options.width!, render.options.height!);

      boxes.forEach((body, i) => {
        const { position, angle, label, customW, customH } = body as any;
        const w = customW;
        const h = customH;
        const radius = Math.min(15, w / 6, h / 4);

        ctx.save();
        ctx.translate(position.x, position.y);
        ctx.rotate(angle);

        // Sombra negra igual para todas las cajas
        ctx.shadowColor = "rgba(0,0,0,0.18)";
        ctx.shadowBlur = 16;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 4;

        // rectángulo redondeado
        ctx.beginPath();
        ctx.moveTo(-w / 2 + radius, -h / 2);
        ctx.lineTo(w / 2 - radius, -h / 2);
        ctx.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + radius);
        ctx.lineTo(w / 2, h / 2 - radius);
        ctx.quadraticCurveTo(w / 2, h / 2, w / 2 - radius, h / 2);
        ctx.lineTo(-w / 2 + radius, h / 2);
        ctx.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - radius);
        ctx.lineTo(-w / 2, -h / 2 + radius);
        ctx.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + radius, -h / 2);
        ctx.closePath();

        ctx.fillStyle = colors[i];
        ctx.fill();

        // Quitar sombra para el texto
        ctx.shadowColor = "transparent";
        ctx.shadowBlur = 0;

        // texto
        ctx.fillStyle = "white";
        ctx.font = "24px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(label, 0, 0);

        ctx.restore();
      });
    });

    Render.run(render);
    const runner = Runner.create();
    Runner.run(runner, engine);

    return () => {
      sceneRef.current?.removeEventListener("mouseleave", handleMouseLeave);
      Render.stop(render);
      Runner.stop(runner);
      Engine.clear(engine);
      render.canvas.remove();
      (render as any).textures = {};
    };
  }, []);

  return (
    <div
      ref={sceneRef}
      style={{
        width: "100%",
        height: "100%",
        minHeight: 400,
        position: "relative",
        borderRadius: 20,
        overflow: "hidden",
        background: "#fff",
      }}
    />
  );
}
