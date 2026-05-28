import ctypes, sys

mp3 = sys.argv[1]
ctypes.windll.winmm.mciSendStringW(f'open "{mp3}" type mpegvideo alias ttsmp3', None, 0, None)
ctypes.windll.winmm.mciSendStringW('play ttsmp3 wait', None, 0, None)
ctypes.windll.winmm.mciSendStringW('close ttsmp3', None, 0, None)
