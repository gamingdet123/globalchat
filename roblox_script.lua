local HttpService = game:GetService("HttpService")
local Players = game:GetService("Players")

local URL = "https://YOUR-SERVER-URL/chat"

Players.PlayerAdded:Connect(function(player)
    player.Chatted:Connect(function(msg)
        local data = {
            username = player.Name,
            message = msg
        }

        local json = HttpService:JSONEncode(data)

        pcall(function()
            HttpService:PostAsync(URL, json, Enum.HttpContentType.ApplicationJson)
        end)
    end)
end)
