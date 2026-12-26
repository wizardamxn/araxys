import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAppSelector } from "@/store/hooks";
import pageHtml from "@/components/landing/page/page.html?raw";
import css from "@/components/landing/page/page.css?inline";
import sceneImg from "@/components/landing/page/footer/scene.webp";
import midImg from "@/components/landing/page/footer/mid.webp";
import nearImg from "@/components/landing/page/footer/near.webp";
import { startScene } from "@/components/landing/page/scene.js";

// page.html names its images by file; swap in the URLs the build gives them.
const html = pageHtml
  .replace("footer/scene.webp", sceneImg)
  .replace("footer/mid.webp", midImg)
  .replace("footer/near.webp", nearImg);

/**
 * The public landing page. It lives in a shadow root so its styles and the
 * app's (Tailwind reset, theme colours) can't affect each other.
 */
const Landing = () => {
  const host = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const isAuthed = useAppSelector((s) => !!s.user.user);

  useEffect(() => {
    const el = host.current!;
    const root = el.shadowRoot ?? el.attachShadow({ mode: "open" });
    root.innerHTML = `<style>${css}</style>${html}`;

    // Signed-in visitors go to the app instead of the sign-up form.
    if (isAuthed) {
      root.querySelectorAll('a[href="/signup"]').forEach((a) => {
        a.setAttribute("href", "/dashboard");
        a.firstChild!.textContent = "Open app";
      });
      root
        .querySelectorAll<HTMLElement>('a[href="/login"], a[href="/forgot-password"]')
        // Hidden, not removed: the scene still moves the nav's "Sign in".
        .forEach((a) => (a.style.display = "none"));
    }

    const stopScene = startScene(root);

    // Links inside a shadow root need help: #anchors don't scroll on their
    // own, and app routes should change without reloading the page.
    const onClick = (e: Event) => {
      const { button, metaKey, ctrlKey, shiftKey, altKey } = e as MouseEvent;
      if (button || metaKey || ctrlKey || shiftKey || altKey) return;
      const href = (e.target as Element).closest("a")?.getAttribute("href");
      if (!href) return;
      e.preventDefault();
      if (href.startsWith("#")) {
        root.getElementById(href.slice(1))?.scrollIntoView();
      } else {
        navigate(href);
        window.scrollTo(0, 0);
      }
    };
    root.addEventListener("click", onClick);

    return () => {
      root.removeEventListener("click", onClick);
      stopScene();
    };
  }, [isAuthed, navigate]);

  return <div ref={host} />;
};

export default Landing;
