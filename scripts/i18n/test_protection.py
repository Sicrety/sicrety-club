import unittest
from protection import valid,translate_protected

class ProtectionTests(unittest.TestCase):
    def test_exact_tokens(self):
        self.assertTrue(valid('0.30 BSC-USD per SICY · 100%','0.30 BSC-USD por SICY · 100%'))
        self.assertFalse(valid('0.30 BSC-USD','0.31 BSC-USD'))
        self.assertFalse(valid('SICRETY','Sicrety'))
        self.assertTrue(valid('SICY balance','SICY余额'))
        self.assertFalse(valid('SICRETY at sicrety.club','SICRETY en sicrety.com'))
    def test_mask_restoration(self):
        def fake(s):
            if 'ZXQ' not in s:return '0,30 USDX por resultado'
            return s.lower().replace(' per result',' por resultado')
        self.assertEqual(translate_protected('0.30 USDX per result',fake),'0.30 USDX por resultado')
    def test_reject_dropped_marker(self):
        self.assertIsNone(translate_protected('SICY balance',lambda _: 'saldo'))
    def test_address_unchanged(self):
        self.assertEqual(translate_protected('0x123456',lambda _: 'bad'),'0x123456')
    def test_placeholder_reordered(self):
        self.assertTrue(valid('Hello {{0}}, amount {{1}} USDX','Saldo {{1}} USDX, olá {{0}}'))
        self.assertFalse(valid('Hello {{0}}, amount {{1}} USDX','Saldo {{1}} USDX'))
    def test_quality_loops(self):
        self.assertFalse(valid('Business','Business Business Business'))
        self.assertFalse(valid('Find your','Find your '*100))
        self.assertFalse(valid('Word','字'*100))
        self.assertTrue(valid('Minimum 5 BSC-USD','En az 5 BSC-USD'))
        self.assertIsNone(translate_protected('Business',lambda _: 'Business Business Business'))
if __name__=='__main__':unittest.main()
