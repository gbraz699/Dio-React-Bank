import { loginService } from "./login";
import { describe, it, expect, vi } from 'vitest';

describe("loginService", () => {

    const mockAlert = vi.fn();
    window.alert = mockAlert;

    it('deve exibir um alerta de boas vinda', () => {
        loginService();
        expect(mockAlert).toHaveBeenCalledWith("Bom dia! Serviço de login ainda não implementado.");
    });
})